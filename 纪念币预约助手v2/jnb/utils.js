(function (root) {
  'use strict';

  const VALID_PROVINCE_CODES = new Set([
    '11', '12', '13', '14', '15',
    '21', '22', '23',
    '31', '32', '33', '34', '35', '36', '37',
    '41', '42', '43', '44', '45', '46',
    '50', '51', '52', '53', '54',
    '61', '62', '63', '64', '65',
    '71', '81', '82', '91'
  ]);

  const ID_WEIGHTS = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  const ID_CHECK_CODES = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

  const MUNICIPALITIES = {
    '北京': '北京市',
    '北京市': '北京市',
    '上海': '上海市',
    '上海市': '上海市',
    '天津': '天津市',
    '天津市': '天津市',
    '重庆': '重庆市',
    '重庆市': '重庆市'
  };

  const BEIJING_DISTRICTS = new Set([
    '东城', '东城区',
    '西城', '西城区',
    '朝阳', '朝阳区',
    '丰台', '丰台区',
    '石景山', '石景山区',
    '海淀', '海淀区',
    '门头沟', '门头沟区',
    '房山', '房山区',
    '通州', '通州区',
    '顺义', '顺义区',
    '昌平', '昌平区',
    '大兴', '大兴区',
    '怀柔', '怀柔区',
    '平谷', '平谷区',
    '密云', '密云区',
    '延庆', '延庆区'
  ]);

  /**
   * Checks whether year/month/day forms a real Gregorian calendar date.
   * @param {number} year
   * @param {number} month 1-12
   * @param {number} day 1-31
   * @returns {boolean}
   */
  function isValidCalendarDate(year, month, day) {
    if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
      return false;
    }
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const date = new Date(year, month - 1, day);
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  /**
   * Validates a 15-digit or 18-digit Chinese Resident ID card number, including GB 11643-1999 checksum.
   * @param {unknown} raw
   * @returns {{ valid: boolean, normalized: string, reason: string }}
   */
  function isValidChineseIdCard(raw) {
    const normalized = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
    if (!normalized) {
      return { valid: false, normalized: '', reason: '请输入身份证号码' };
    }

    if (!/(^\d{15}$)|(^\d{17}[\dX]$)/.test(normalized)) {
      return { valid: false, normalized, reason: '身份证号格式错误（应为15位或18位）' };
    }

    const provinceCode = normalized.slice(0, 2);
    if (!VALID_PROVINCE_CODES.has(provinceCode)) {
      return { valid: false, normalized, reason: '身份证号前两位地区码无效' };
    }

    const currentYear = new Date().getFullYear();

    if (normalized.length === 15) {
      const year = 1900 + Number(normalized.slice(6, 8));
      const month = Number(normalized.slice(8, 10));
      const day = Number(normalized.slice(10, 12));
      if (!isValidCalendarDate(year, month, day)) {
        return { valid: false, normalized, reason: '身份证号出生日期无效' };
      }
      return { valid: true, normalized, reason: '' };
    }

    const year = Number(normalized.slice(6, 10));
    const month = Number(normalized.slice(10, 12));
    const day = Number(normalized.slice(12, 14));
    if (year < 1900 || year > currentYear || !isValidCalendarDate(year, month, day)) {
      return { valid: false, normalized, reason: '身份证号出生日期无效' };
    }

    let sum = 0;
    for (let i = 0; i < 17; i++) {
      sum += Number(normalized[i]) * ID_WEIGHTS[i];
    }
    const expectedCheck = ID_CHECK_CODES[sum % 11];
    if (normalized[17] !== expectedCheck) {
      return { valid: false, normalized, reason: '身份证号校验位错误，请核对是否输错数字' };
    }

    return { valid: true, normalized, reason: '' };
  }

  /**
   * Normalizes an exchange date input ("YYYY-MM-DD" or "YYYYMMDD") to "YYYY-MM-DD".
   * Returns "" for empty input, or null if invalid.
   * @param {unknown} raw
   * @returns {string|null}
   */
  function normalizeDateInput(raw) {
    if (raw == null) {
      return '';
    }
    const text = String(raw).trim();
    if (!text) {
      return '';
    }

    let year;
    let month;
    let day;

    const dashMatch = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(text);
    const compactMatch = /^(\d{4})(\d{2})(\d{2})$/.exec(text);

    if (dashMatch) {
      year = Number(dashMatch[1]);
      month = Number(dashMatch[2]);
      day = Number(dashMatch[3]);
    } else if (compactMatch) {
      year = Number(compactMatch[1]);
      month = Number(compactMatch[2]);
      day = Number(compactMatch[3]);
    } else {
      return null;
    }

    if (year < 2000 || year > 2100 || !isValidCalendarDate(year, month, day)) {
      return null;
    }

    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  }

  /**
   * Parses a single branch line into structured cascade segments.
   * Examples:
   * - "北京市/北京市/朝阳区/平乐园支行" -> { province: "北京市", city: "北京市", district: "朝阳区", branch: "平乐园支行" }
   * - "朝阳区，平乐园支行" -> { province: "北京市", city: "北京市", district: "朝阳区", branch: "平乐园支行" }
   * - "平乐园支行" -> { province: "", city: "", district: "", branch: "平乐园支行" }
   * @param {unknown} line
   * @returns {{ province: string, city: string, district: string, branch: string }|null}
   */
  function parseBranchTarget(line) {
    if (typeof line !== 'string') {
      return null;
    }
    const cleaned = line.trim();
    if (!cleaned) {
      return null;
    }

    const parts = cleaned
      .split(/[/,，|｜\t]+/)
      .map(part => part.trim())
      .filter(Boolean);

    if (parts.length === 0) {
      return null;
    }

    if (parts.length >= 4) {
      const province = MUNICIPALITIES[parts[0]] || parts[0];
      const city = MUNICIPALITIES[parts[1]] || parts[1];
      return {
        province,
        city,
        district: parts[2],
        branch: parts.slice(3).join('')
      };
    }

    if (parts.length === 3) {
      const muni = MUNICIPALITIES[parts[0]];
      if (muni) {
        return {
          province: muni,
          city: muni,
          district: parts[1],
          branch: parts[2]
        };
      }
      return {
        province: parts[0],
        city: parts[1],
        district: '',
        branch: parts[2]
      };
    }

    if (parts.length === 2) {
      const first = parts[0];
      const second = parts[1];
      if (BEIJING_DISTRICTS.has(first)) {
        const district = first.endsWith('区') ? first : `${first}区`;
        return {
          province: '北京市',
          city: '北京市',
          district,
          branch: second
        };
      }
      const muni = MUNICIPALITIES[first];
      if (muni) {
        return {
          province: muni,
          city: muni,
          district: '',
          branch: second
        };
      }
      return {
        province: '',
        city: '',
        district: first,
        branch: second
      };
    }

    return {
      province: '',
      city: '',
      district: '',
      branch: parts[0]
    };
  }

  /**
   * Parses multi-line text into an array of unique structured branch targets.
   * @param {unknown} text
   * @returns {Array<{ province: string, city: string, district: string, branch: string }>}
   */
  function parseBranchTargets(text) {
    if (typeof text !== 'string' || !text.trim()) {
      return [];
    }

    const lines = text.split(/\r?\n/);
    const targets = [];
    const seen = new Set();

    lines.forEach(line => {
      const parsed = parseBranchTarget(line);
      if (!parsed || !parsed.branch) {
        return;
      }
      const key = `${parsed.province}|${parsed.city}|${parsed.district}|${parsed.branch}`;
      if (!seen.has(key)) {
        seen.add(key);
        targets.push(parsed);
      }
    });

    return targets;
  }

  /**
   * Normalizes a raw branchTargets array (e.g. from storage or imported JSON).
   * @param {unknown} rawTargets
   * @returns {Array<{ province: string, city: string, district: string, branch: string }>}
   */
  function normalizeBranchTargets(rawTargets) {
    if (!Array.isArray(rawTargets)) {
      return [];
    }

    const targets = [];
    const seen = new Set();

    rawTargets.forEach(item => {
      let parsed = null;
      if (typeof item === 'string') {
        parsed = parseBranchTarget(item);
      } else if (item && typeof item === 'object') {
        const branch = item.branch == null ? '' : String(item.branch).trim();
        if (branch) {
          const province = item.province == null ? '' : String(item.province).trim();
          const city = item.city == null ? '' : String(item.city).trim();
          const district = item.district == null ? '' : String(item.district).trim();
          parsed = { province, city, district, branch };
        }
      }

      if (!parsed || !parsed.branch) {
        return;
      }

      const key = `${parsed.province}|${parsed.city}|${parsed.district}|${parsed.branch}`;
      if (!seen.has(key)) {
        seen.add(key);
        targets.push(parsed);
      }
    });

    return targets;
  }

  /**
   * Extracts structured branch targets from a saved person record (backward-compatible).
   * @param {Record<string, unknown>|null|undefined} record
   * @returns {Array<{ province: string, city: string, district: string, branch: string }>}
   */
  function getRecordBranchTargets(record) {
    if (!record || typeof record !== 'object') {
      return [];
    }
    const structured = normalizeBranchTargets(record.branchTargets);
    if (structured.length > 0) {
      return structured;
    }
    if (typeof record.appointmentBranch === 'string' && record.appointmentBranch.trim()) {
      return parseBranchTargets(record.appointmentBranch);
    }
    return [];
  }

  /**
   * Formats a single branch target as a concise human-readable line.
   * @param {{ province?: string, city?: string, district?: string, branch?: string }} target
   * @returns {string}
   */
  function formatBranchTarget(target) {
    if (!target || !target.branch) {
      return '';
    }
    if (target.province && target.city && target.district) {
      if (target.province === target.city) {
        return `${target.province}/${target.district}/${target.branch}`;
      }
      return `${target.province}/${target.city}/${target.district}/${target.branch}`;
    }
    if (target.district) {
      return `${target.district}，${target.branch}`;
    }
    if (target.province && target.city) {
      return `${target.province}/${target.city}/${target.branch}`;
    }
    return target.branch;
  }

  /**
   * Formats branchTargets into multi-line text for the edit textarea.
   * @param {Record<string, unknown>} record
   * @returns {string}
   */
  function formatRecordBranchesToText(record) {
    const targets = getRecordBranchTargets(record);
    if (targets.length === 0) {
      return '';
    }
    return targets.map(formatBranchTarget).join('\n');
  }

  /**
   * Formats a short pill label for the floating toolbar.
   * @param {{ district?: string, branch?: string }} target
   * @returns {string}
   */
  function formatShortBranchLabel(target) {
    const raw = (target && target.branch ? target.branch : '').trim();
    if (!raw) {
      return '';
    }
    let shortName = raw
      .replace(/^中国(建设|工商|农业|中国|交通|邮政储蓄)银行股份有限公司/, '')
      .replace(/^北京市?/, '');
    if (shortName.length > 8) {
      shortName = shortName.replace(/(支行|分行|营业部)$/, '');
    }
    return shortName || raw;
  }

  root.JNBHelper = {
    isValidChineseIdCard,
    normalizeDateInput,
    parseBranchTarget,
    parseBranchTargets,
    normalizeBranchTargets,
    getRecordBranchTargets,
    formatBranchTarget,
    formatRecordBranchesToText,
    formatShortBranchLabel
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
