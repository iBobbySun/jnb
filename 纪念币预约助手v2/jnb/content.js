const BASIC_FIELD_CONFIGS = [
  { key: 'name', dataKey: 'userName', label: '姓名' },
  { key: 'idCard', dataKey: 'idCard', label: '证件号' },
  { key: 'phone', dataKey: 'phone', label: '手机号' }
];

const POST_BRANCH_FIELD_CONFIGS = [
  { key: 'appointmentDate', dataKey: 'appointmentDate', label: '兑换日期' },
  { key: 'appointmentQuantity', dataKey: 'appointmentQuantity', label: '预约数量' }
];

const FIELD_SELECTORS = {
  name: [
    '#USR_NM',
    'input[id^="txt_name_"]',
    '#name',
    '#txtName',
    '#username',
    '#userName',
    '#oppAcNme',
    'input[placeholder*="姓名" i]',
    'input[name*="usr_nm" i]',
    'input[id*="USR_NM"]',
    'input[name*="USR_NM"]',
    'input[id*="客户姓名"]',
    'input[name*="客户姓名"]',
    'input[id*="姓名"]',
    'input[name*="姓名"]',
    'input[id*="客户"]',
    'input[name*="客户"]',
    'input[id*="fullname" i]',
    'input[id*="realname" i]',
    'input[name*="name" i]',
    'input[id*="name" i]',
    '.cell .information-input:nth-of-type(1) .el-input__inner'
  ],
  idCard: [
    '#CRDT_NO',
    'input[id^="txt_identitynumber_"]',
    '#identNo',
    '#txtIdNo',
    '#idcard',
    '#idCard',
    '#sfzh',
    'input[name="sfzh"]',
    '#credNumTemp',
    '.credNumTemp',
    'input[placeholder*="身份证" i]',
    'input[placeholder*="证件" i]',
    'input[name*="crdt_no" i]',
    'input[id*="证件号码"]',
    'input[name*="证件号码"]',
    '.cell .information-input:nth-of-type(3) .el-input__inner',
    'input[name*="id" i]',
    'input[id*="id" i]'
  ],
  phone: [
    '#MBLPH_NO',
    'input[id^="txt_mobile_"]',
    '#mobile',
    '#txtMobile',
    '#tel',
    '#sjhm',
    'input[name="sjhm"]',
    '#mblph_no',
    '.secure-input-plain-phone',
    'input[placeholder*="手机" i]',
    'input[placeholder*="联系方式"]',
    'input[placeholder*="联系电话"]',
    'input[name*="phone" i]',
    'input[id*="phone" i]',
    'input[name*="mobile" i]',
    'input[id*="mobile" i]',
    'input[name*="cellphone" i]',
    'input[id*="cellphone" i]',
    'input[id*="telephone" i]',
    'input[type="tel"]',
    '.cell .information-input:nth-of-type(4) .el-input__inner'
  ],
  appointmentBranch: [
    '#xzwd',
    '#txtBranch',
    '#branch',
    '#网点',
    '#appointmentBranch',
    '#orglevel1',
    'input[placeholder*="网点" i]',
    'input[name*="branch" i]',
    'input[id*="branch" i]',
    'select[name*="branch" i]',
    'select[id*="branch" i]',
    'select[name*="网点" i]',
    'select[id*="网点" i]',
    'select[name*="营业厅" i]',
    'select[id*="营业厅" i]',
    'select[name*="预约网点" i]',
    'select[id*="预约网点" i]'
  ],
  appointmentDate: [
    '#BOOKING_DATE',
    'input[name="BOOKING_DATE"]',
    'input[id*="booking_date" i]',
    'input[name*="booking_date" i]',
    'input[placeholder*="兑换日期"]',
    'input[placeholder*="预约日期"]',
    'input[placeholder*="领取日期"]',
    'select[id*="booking_date" i]',
    'select[name*="booking_date" i]',
    'select[id*="exchangeDate" i]',
    'select[name*="exchangeDate" i]'
  ],
  appointmentQuantity: [
    '#BOOKING_NUM',
    '#cardvalue0',
    'input[type="number"][id^="sel_"]',
    '#txtQuantity',
    '#quantity',
    '#预约数量',
    '#appointmentQuantity',
    'input[placeholder*="数量" i]',
    'input[aria-label*="数量" i]',
    'input[name*="quantity" i]',
    'input[id*="quantity" i]',
    'input[name*="amount" i]',
    'input[id*="amount" i]',
    'select[name*="quantity" i]',
    'select[id*="quantity" i]',
    'select[name*="数量" i]',
    'select[id*="数量" i]',
    'select[name*="amount" i]',
    'select[id*="amount" i]'
  ]
};

const CASCADE_SELECTORS = {
  province: [
    '#Prov_Cd',
    'select[name="Prov_Cd"]',
    'select[id*="prov" i]',
    'select[name*="prov" i]'
  ],
  city: [
    '#City_Cd',
    'select[name="City_Cd"]',
    'select[id*="city" i]',
    'select[name*="city" i]'
  ],
  district: [
    '#CntyAndDstc_Cd',
    'select[name="CntyAndDstc_Cd"]',
    'select[id*="cnty" i]',
    'select[name*="cnty" i]',
    'select[id*="district" i]',
    'select[name*="district" i]',
    'select[id*="county" i]',
    'select[name*="county" i]'
  ]
};

const CAPTCHA_SELECTORS = [
  '#VERYCODE',
  'input[name="VERYCODE"]',
  'input[placeholder*="附加码"]',
  'input[placeholder*="图形验证码"]',
  'input[id*="captcha" i]',
  'input[name*="captcha" i]',
  'input[id*="verify" i]',
  'input[name*="verify" i]',
  'input[id*="yzm" i]',
  'input[name*="yzm" i]',
  'input[placeholder*="验证码"]',
  '#MOBILE_CODE'
];

const BANK_HOST_PATTERNS = [
  /(^|\.)ccb\.com$/i,
  /(^|\.)ccb\.cn$/i,
  /(^|\.)icbc\.com\.cn$/i,
  /(^|\.)boc\.cn$/i,
  /(^|\.)abchina\.com$/i,
  /(^|\.)95559\.com\.cn$/i,
  /(^|\.)hxb\.com\.cn$/i,
  /(^|\.)psbc\.com$/i,
  /(^|\.)startbank\.com\.cn$/i
];

const NON_FILLABLE_INPUT_TYPES = new Set([
  'hidden',
  'submit',
  'button',
  'reset',
  'checkbox',
  'radio',
  'file',
  'image',
  'search'
]);

/**
 * Checks whether an element and its ancestors are visible in CSS layout.
 * @param {Element} el
 * @returns {boolean}
 */
function isElementVisible(el) {
  let current = el;
  while (current && current.nodeType === 1) {
    const style = window.getComputedStyle(current);
    if (style.display === 'none' || style.visibility === 'hidden') {
      return false;
    }
    if (current === document.documentElement) {
      break;
    }
    current = current.parentElement;
  }
  return true;
}

/**
 * Checks whether an input appears to be a search/query box.
 * @param {Element} el
 * @returns {boolean}
 */
function isSearchInput(el) {
  const type = (el.type || '').toLowerCase();
  const id = el.id || '';
  const name = el.name || '';
  const className = typeof el.className === 'string' ? el.className : '';
  const placeholder = el.getAttribute('placeholder') || '';

  return (
    type === 'search' ||
    /search/i.test(id) ||
    /search/i.test(name) ||
    /\bsearch\b/i.test(className) ||
    /搜索|查询/.test(placeholder)
  );
}

/**
 * Determines whether a matched DOM element can be safely filled for a given field.
 * @param {Element} el
 * @param {string} field
 * @param {Set<Element>} usedElements
 * @returns {boolean}
 */
function isFillableElement(el, field, usedElements) {
  if (!el || usedElements.has(el)) {
    return false;
  }

  const tag = el.tagName ? el.tagName.toLowerCase() : '';
  if (tag !== 'input' && tag !== 'select' && tag !== 'textarea') {
    return false;
  }

  if (el.disabled || el.readOnly) {
    return false;
  }

  if (tag === 'input') {
    const inputType = (el.getAttribute('type') || el.type || 'text').toLowerCase();
    if (NON_FILLABLE_INPUT_TYPES.has(inputType)) {
      return false;
    }
    if (inputType === 'date' && field !== 'appointmentDate') {
      return false;
    }
  }

  if (!isElementVisible(el)) {
    return false;
  }

  if (field !== 'appointmentBranch' && isSearchInput(el)) {
    return false;
  }

  return true;
}

/**
 * Sets value on an input/textarea using the native setter so reactive frameworks detect it.
 * @param {HTMLInputElement|HTMLTextAreaElement} element
 * @param {string} value
 */
function setInputValue(element, value) {
  element.dispatchEvent(new Event('focus', { bubbles: true }));

  const tag = element.tagName.toLowerCase();
  const proto = tag === 'textarea' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');

  if (descriptor && typeof descriptor.set === 'function') {
    descriptor.set.call(element, value);
  } else {
    element.value = value;
  }

  ['input', 'change', 'blur'].forEach(eventType => {
    element.dispatchEvent(new Event(eventType, { bubbles: true }));
  });
}

/**
 * Syncs CCB custom wrapper label (.pbd_selectCtrl > .cur_select) when a <select> changes programmatically.
 * @param {HTMLSelectElement} select
 */
function syncCcbSelectLabel(select) {
  const wrapper = select.closest ? select.closest('.pbd_selectCtrl') : null;
  if (!wrapper) {
    return;
  }
  const display = wrapper.querySelector('.cur_select');
  const selectedOpt = select.options[select.selectedIndex];
  if (display && selectedOpt) {
    display.textContent = (selectedOpt.text || '').trim();
  }
}

/**
 * Normalizes a Chinese administrative area name for resilient matching.
 * @param {string} text
 * @returns {string}
 */
function normalizeAreaText(text) {
  return String(text || '')
    .trim()
    .replace(/（.*?）|\(.*?\)/g, '')
    .replace(/(省|市|区|县|自治区|特别行政区)$/, '')
    .trim();
}

/**
 * Matches an option inside a <select>, skipping disabled/sold-out options unless reporting sold-out.
 * @param {HTMLSelectElement} select
 * @param {string} value
 * @param {boolean} [allowAreaNormalize=false]
 * @returns {{ matched: boolean, soldOut?: boolean, text?: string, option?: HTMLOptionElement }}
 */
function selectOptionMatching(select, value, allowAreaNormalize = false) {
  if (!select || !value) {
    return { matched: false };
  }

  const trimmed = value.trim();
  const normQuery = allowAreaNormalize ? normalizeAreaText(trimmed) : trimmed;

  let matchedIndex = -1;
  let soldOutText = '';

  const checkMatch = (optVal, optText, exactOnly) => {
    if (!optText || optVal === '') {
      return false;
    }
    if (exactOnly) {
      if (optVal === trimmed || optText === trimmed) {
        return true;
      }
      if (allowAreaNormalize && normQuery && normalizeAreaText(optText) === normQuery) {
        return true;
      }
      return false;
    }
    if (optText.includes(trimmed) || trimmed.includes(optText)) {
      return true;
    }
    if (allowAreaNormalize && normQuery) {
      const normOpt = normalizeAreaText(optText);
      if (normOpt && (normOpt.includes(normQuery) || normQuery.includes(normOpt))) {
        return true;
      }
    }
    return false;
  };

  for (const exactOnly of [true, false]) {
    for (let i = 0; i < select.options.length; i++) {
      const option = select.options[i];
      const optVal = (option.value || '').trim();
      const optText = (option.text || '').trim();
      if (!checkMatch(optVal, optText, exactOnly)) {
        continue;
      }
      if (option.disabled || /售完/.test(optText)) {
        if (!soldOutText) {
          soldOutText = optText;
        }
        continue;
      }
      matchedIndex = i;
      break;
    }
    if (matchedIndex !== -1) {
      break;
    }
  }

  if (matchedIndex === -1) {
    if (soldOutText) {
      return { matched: false, soldOut: true, text: soldOutText };
    }
    return { matched: false };
  }

  const chosen = select.options[matchedIndex];
  select.selectedIndex = matchedIndex;
  syncCcbSelectLabel(select);
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return { matched: true, text: (chosen.text || '').trim(), option: chosen };
}

/**
 * Matches and selects an option on a <select> element.
 * @param {HTMLSelectElement} select
 * @param {string} value
 * @returns {boolean}
 */
function handleSelect(select, value) {
  return selectOptionMatching(select, value, false).matched;
}

/**
 * Formats an ISO date ("YYYY-MM-DD") to match what the target bank element expects.
 * @param {Element} element
 * @param {string} isoDate
 * @returns {string}
 */
function formatDateForElement(element, isoDate) {
  const helper = globalThis.JNBHelper;
  const normalized = helper ? helper.normalizeDateInput(isoDate) : isoDate;
  if (!normalized) {
    return '';
  }

  const tag = element.tagName ? element.tagName.toLowerCase() : '';
  const inputType = tag === 'input' ? (element.getAttribute('type') || element.type || 'text').toLowerCase() : '';
  if (inputType === 'date') {
    return normalized;
  }

  const beginVal = (document.getElementById('begintime')?.value || document.getElementById('beginSpan')?.textContent || '').trim();
  const isCompactCcb = element.id === 'BOOKING_DATE' || /^\d{8}$/.test(beginVal);
  if (isCompactCcb) {
    return normalized.replace(/-/g, '');
  }

  return normalized;
}

/**
 * Finds the first visible <select> element matching a list of selectors.
 * @param {string[]} selectors
 * @returns {HTMLSelectElement|null}
 */
function findVisibleSelect(selectors) {
  for (const selector of selectors) {
    let nodes;
    try {
      nodes = document.querySelectorAll(selector);
    } catch (err) {
      continue;
    }
    for (const node of nodes) {
      if (node.tagName && node.tagName.toLowerCase() === 'select' && !node.disabled && isElementVisible(node)) {
        return node;
      }
    }
  }
  return null;
}

/**
 * Polls until a predicate returns truthy or timeout expires.
 * @param {() => boolean} predicate
 * @param {number} timeoutMs
 * @param {number} [intervalMs=40]
 * @returns {Promise<boolean>}
 */
function waitForCondition(predicate, timeoutMs, intervalMs = 40) {
  if (predicate()) {
    return Promise.resolve(true);
  }
  return new Promise(resolve => {
    const start = Date.now();
    const timer = setInterval(() => {
      if (predicate()) {
        clearInterval(timer);
        resolve(true);
      } else if (Date.now() - start >= timeoutMs) {
        clearInterval(timer);
        resolve(false);
      }
    }, intervalMs);
  });
}

/**
 * Detects whether a CCB reservation page currently requires SMS verification before province selection.
 * @returns {boolean}
 */
function isCcbSmsPending() {
  const prov = document.getElementById('Prov_Cd');
  const flowId = document.getElementById('FLOWID');
  if (!prov || !flowId) {
    return false;
  }
  if (String(flowId.value || '').trim() !== '') {
    return false;
  }
  const mobileCode = document.getElementById('MOBILE_CODE');
  const veryCode = document.getElementById('VERYCODE');
  return Boolean(
    (mobileCode && isElementVisible(mobileCode)) ||
    (veryCode && isElementVisible(veryCode))
  );
}

/**
 * Counts enabled non-empty options in a <select>.
 * @param {HTMLSelectElement|null} select
 * @returns {number}
 */
function countNonEmptyOptions(select) {
  if (!select) {
    return 0;
  }
  let count = 0;
  for (let i = 0; i < select.options.length; i++) {
    if ((select.options[i].value || '').trim() !== '') {
      count++;
    }
  }
  return count;
}

/**
 * Applies a structured branch target (province -> city -> district -> branch) with CCB cascade support.
 * @param {{ province?: string, city?: string, district?: string, branch?: string }} target
 * @param {Set<Element>} usedElements
 * @param {{ forceBranch?: boolean }} [options]
 * @returns {Promise<{ filled: boolean, skippedForSms?: boolean, soldOut?: boolean, notice?: string, noticeType?: string }>}
 */
async function applyBranchTarget(target, usedElements, options = {}) {
  if (!target || !target.branch) {
    return { filled: false };
  }

  const forceBranch = Boolean(options.forceBranch);
  const provSelect = findVisibleSelect(CASCADE_SELECTORS.province);
  const hasCascade = Boolean(provSelect && (target.province || target.city || target.district));

  if (hasCascade && isCcbSmsPending() && !forceBranch) {
    return {
      filled: false,
      skippedForSms: true,
      notice: '已填基础信息并聚焦附加码；发完短信后将自动选网点并聚焦短信框',
      noticeType: 'warning'
    };
  }

  let districtChanged = false;

  if (hasCascade && target.province) {
    const provResult = selectOptionMatching(provSelect, target.province, true);
    if (provResult.soldOut) {
      return {
        filled: false,
        soldOut: true,
        notice: `${provResult.text} 已售完`,
        noticeType: 'warning'
      };
    }

    if (provResult.matched) {
      const citySelect = findVisibleSelect(CASCADE_SELECTORS.city);
      if (citySelect) {
        await waitForCondition(() => countNonEmptyOptions(citySelect) > 0, 800, 40);
        const cityQuery = target.city || target.province;
        let cityResult = selectOptionMatching(citySelect, cityQuery, true);

        if (!cityResult.matched && !cityResult.soldOut && countNonEmptyOptions(citySelect) === 1) {
          for (let i = 0; i < citySelect.options.length; i++) {
            const opt = citySelect.options[i];
            if ((opt.value || '').trim() !== '' && !opt.disabled) {
              citySelect.selectedIndex = i;
              syncCcbSelectLabel(citySelect);
              citySelect.dispatchEvent(new Event('change', { bubbles: true }));
              cityResult = { matched: true, text: (opt.text || '').trim(), option: opt };
              break;
            }
          }
        }

        if (cityResult.soldOut) {
          return {
            filled: false,
            soldOut: true,
            notice: `${cityResult.text} 已售完`,
            noticeType: 'warning'
          };
        }

        if (cityResult.matched && target.district) {
          const districtSelect = findVisibleSelect(CASCADE_SELECTORS.district);
          if (districtSelect) {
            await waitForCondition(() => countNonEmptyOptions(districtSelect) > 0, 800, 40);
            const distResult = selectOptionMatching(districtSelect, target.district, true);
            if (distResult.soldOut) {
              return {
                filled: false,
                soldOut: true,
                notice: `${distResult.text} 已售完，请点下一个备选网点`,
                noticeType: 'warning'
              };
            }
            if (distResult.matched) {
              districtChanged = true;
            }
          }
        }
      }
    }
  }

  // CCB #ORG_CODE hidden select + #xzwd quickQuery synchronization
  const orgSelect = document.getElementById('ORG_CODE');
  const xzwdInput = document.getElementById('xzwd');

  if (orgSelect && orgSelect.tagName.toLowerCase() === 'select') {
    if (districtChanged) {
      await waitForCondition(() => orgSelect.options.length > 0, 1400, 50);
    }

    if (orgSelect.options.length > 0) {
      const branchResult = selectOptionMatching(orgSelect, target.branch, false);
      if (branchResult.matched && branchResult.option) {
        const opt = branchResult.option;
        const optText = (opt.text || '').trim();
        let clickedQuickLink = false;

        if (xzwdInput && isFillableElement(xzwdInput, 'appointmentBranch', usedElements)) {
          // Trigger focus first so CCB FN008Packer initializes internal `q` and opens panel,
          // then write full branch name + keyup to filter page-2+ branches onto page 1.
          xzwdInput.dispatchEvent(new Event('focus', { bubbles: true }));
          const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
          if (descriptor && typeof descriptor.set === 'function') {
            descriptor.set.call(xzwdInput, optText);
          } else {
            xzwdInput.value = optText;
          }
          xzwdInput.dispatchEvent(new Event('input', { bubbles: true }));
          xzwdInput.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter' }));
          usedElements.add(xzwdInput);

          // Click exact matching item in CCB quickQuery dropdown so native $query_getClickValue()
          // syncs hidden inputs, closes the panel, and runs getNJNB_WD_DATE().
          const quickLinks = Array.from(document.querySelectorAll('#quickQuery_content_box a'));
          let matchedLink = quickLinks.find(link => {
            const titleSpan = link.querySelector('.quickQuery_title');
            const linkTitle = titleSpan ? (titleSpan.textContent || '').trim() : '';
            return linkTitle === optText && isElementVisible(link);
          });
          if (!matchedLink) {
            matchedLink = quickLinks.find(link => (link.textContent || '').includes(optText) && isElementVisible(link));
          }

          if (matchedLink) {
            matchedLink.click();
            clickedQuickLink = true;
          } else {
            xzwdInput.dispatchEvent(new Event('change', { bubbles: true }));
            xzwdInput.dispatchEvent(new Event('blur', { bubbles: true }));
          }
        }

        if (clickedQuickLink) {
          // Yield briefly so Blink executes javascript:$query_getClickValue(...) before checking CheckWeek_input
          await new Promise(resolve => setTimeout(resolve, 30));
          // Allow async JSONP getNJNB_WD_DATE() a brief window to populate #CheckWeek_input
          await waitForCondition(() => {
            const cw = (document.getElementById('CheckWeek_input')?.value || '').trim();
            return /^\d{8}(,\d{8})*$/.test(cw);
          }, 600, 40);
        }

        const isValidAttrVal = (val) => val != null && val !== '' && val !== 'undefined' && val !== 'null';
        const setElVal = (id, attr, force = false) => {
          const el = document.getElementById(id);
          const val = opt.getAttribute(attr);
          if (el && isValidAttrVal(val) && (force || !String(el.value || '').trim() || el.value === 'undefined')) {
            el.value = val;
          }
        };
        const setElHtml = (id, attr, force = false) => {
          const el = document.getElementById(id);
          const val = opt.getAttribute(attr);
          if (el && isValidAttrVal(val) && (force || !String(el.textContent || '').trim())) {
            el.textContent = val;
          }
        };

        setElHtml('KYY_DIV', 'jnbsl', !clickedQuickLink);
        setElHtml('area_wd', 'wddz', !clickedQuickLink);
        setElVal('CheckWeek_input', 'WEEKEND', !clickedQuickLink);
        setElVal('ORG_ADD', 'wddz', !clickedQuickLink);
        setElVal('ORG_TEL', 'wddh', !clickedQuickLink);
        setElVal('WDMJ', 'wdmj', !clickedQuickLink);
        const orgName = document.getElementById('ORG_NAME');
        if (orgName && (!clickedQuickLink || !orgName.value)) orgName.value = optText;
        const orgIdV = document.getElementById('ORG_ID_V');
        if (orgIdV && (!clickedQuickLink || !orgIdV.value)) orgIdV.value = opt.value;

        // Guarantee quickQuery dropdown does not remain open covering the form
        const queryContainer = document.getElementById('quickQuery_container');
        if (queryContainer && isElementVisible(queryContainer)) {
          queryContainer.style.display = 'none';
        }

        const quotaRaw = opt.getAttribute('jnbsl');
        if (quotaRaw !== null && quotaRaw !== '' && Number(quotaRaw) <= 0) {
          return {
            filled: true,
            soldOut: true,
            notice: `⚠️ ${optText} 可预约数量为 0，建议立刻切下一个备选网点！`,
            noticeType: 'warning'
          };
        }

        return { filled: true };
      }
    }
  }

  // Standard fallback: fill visible branch input or <select>
  const branchFilled = fillSingleField('appointmentBranch', target.branch, usedElements);
  return { filled: branchFilled };
}

/**
 * Fills a single field using FIELD_SELECTORS.
 * @param {string} key
 * @param {string} rawValue
 * @param {Set<Element>} usedElements
 * @returns {boolean}
 */
function fillSingleField(key, rawValue, usedElements) {
  const value = rawValue == null ? '' : String(rawValue).trim();
  if (!value) {
    return false;
  }

  const selectors = FIELD_SELECTORS[key] || [];
  for (const selector of selectors) {
    let candidates;
    try {
      candidates = document.querySelectorAll(selector);
    } catch (err) {
      continue;
    }

    for (const element of candidates) {
      if (!isFillableElement(element, key, usedElements)) {
        continue;
      }

      const finalValue = key === 'appointmentDate' ? formatDateForElement(element, value) : value;
      if (!finalValue) {
        continue;
      }

      if (element.tagName.toLowerCase() === 'select') {
        if (handleSelect(element, finalValue)) {
          usedElements.add(element);
          return true;
        }
      } else {
        setInputValue(element, finalValue);
        usedElements.add(element);
        return true;
      }
    }
  }

  return false;
}

/**
 * Focuses the first empty visible captcha/verification input to save manual clicks.
 * @returns {boolean}
 */
function focusCaptchaInput() {
  for (const selector of CAPTCHA_SELECTORS) {
    let candidates;
    try {
      candidates = document.querySelectorAll(selector);
    } catch (err) {
      continue;
    }

    for (const el of candidates) {
      if (!el || el.tagName.toLowerCase() !== 'input') {
        continue;
      }
      if (el.disabled || el.readOnly || !isElementVisible(el)) {
        continue;
      }
      if (String(el.value || '').trim() !== '') {
        continue;
      }
      try {
        if (typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ block: 'center', behavior: 'instant' });
        }
        el.focus();
        return true;
      } catch (err) {
        return false;
      }
    }
  }
  return false;
}

/**
 * Checks CCB sensitive personal info authorization checkbox (#NOTICECHECK) so #submitButton becomes active.
 * Never clicks #submitButton itself.
 * @returns {boolean}
 */
function ensureCcbAgreementChecked() {
  const checkbox = document.getElementById('NOTICECHECK');
  if (!checkbox || checkbox.tagName.toLowerCase() !== 'input' || checkbox.type !== 'checkbox') {
    return false;
  }
  if (checkbox.disabled || !isElementVisible(checkbox) || checkbox.checked) {
    return false;
  }
  checkbox.click();
  return Boolean(checkbox.checked);
}

/**
 * Reads CCB per-product max booking quantity from #Scr_PD_ECD (4th segment) or #KYYSPAN.
 * @returns {number|null}
 */
function getCcbMaxQuantity() {
  const productSelect = document.getElementById('Scr_PD_ECD');
  if (productSelect && productSelect.value) {
    const parts = String(productSelect.value).split('|');
    const maxFromProduct = Number(parts[3]);
    if (Number.isInteger(maxFromProduct) && maxFromProduct > 0) {
      return maxFromProduct;
    }
  }
  const maxSpan = document.getElementById('KYYSPAN');
  if (maxSpan) {
    const maxFromSpan = Number((maxSpan.textContent || '').trim());
    if (Number.isInteger(maxFromSpan) && maxFromSpan > 0) {
      return maxFromSpan;
    }
  }
  return null;
}

/**
 * Focuses CCB SMS verification input (#MOBILE_CODE) if visible and empty.
 * @returns {boolean}
 */
function focusSmsCodeInput() {
  const el = document.getElementById('MOBILE_CODE');
  if (!el || el.tagName.toLowerCase() !== 'input' || el.disabled || el.readOnly || !isElementVisible(el)) {
    return false;
  }
  if (String(el.value || '').trim() !== '') {
    return false;
  }
  try {
    if (typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    el.focus();
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Fills matching form fields on the current document (async for cascade selects).
 * @param {Record<string, unknown>} data
 * @param {{ branchIndex?: number, forceBranch?: boolean, branchOnly?: boolean, focusSmsAfterBranch?: boolean }} [options]
 * @returns {Promise<{ success: boolean, filled: string[], unmatched: string[], focusedCaptcha: boolean, soldOut?: boolean, skippedForSms?: boolean, notice?: string, noticeType?: string }>}
 */
async function fillFormAsync(data, options = {}) {
  const helper = globalThis.JNBHelper;
  const safeData = data && typeof data === 'object' ? data : {};
  const filled = [];
  const unmatched = [];
  const usedElements = new Set();

  let notice = '';
  let noticeType = '';
  let soldOut = false;
  let skippedForSms = false;

  // 1. Basic fields first (CCB AJAX uses CRDT_NO)
  if (!options.branchOnly) {
    BASIC_FIELD_CONFIGS.forEach(({ key, dataKey, label }) => {
      const value = safeData[dataKey] == null ? '' : String(safeData[dataKey]).trim();
      if (!value) {
        return;
      }
      if (fillSingleField(key, value, usedElements)) {
        filled.push(label);
      } else {
        unmatched.push(label);
      }
    });
  }

  // 2. Branch cascade (province -> city -> district -> branch)
  const branchTargets = helper ? helper.getRecordBranchTargets(safeData) : [];
  const requestedIndex = Number.isInteger(options.branchIndex) && options.branchIndex >= 0
    ? options.branchIndex
    : 0;
  const activeTarget = branchTargets[requestedIndex] || branchTargets[0] || null;

  if (activeTarget && activeTarget.branch) {
    const branchOutcome = await applyBranchTarget(activeTarget, usedElements, {
      forceBranch: Boolean(options.forceBranch || options.branchOnly)
    });

    if (branchOutcome.filled) {
      filled.push('预约网点');
    } else if (!branchOutcome.skippedForSms) {
      unmatched.push('预约网点');
    }

    if (branchOutcome.soldOut) {
      soldOut = true;
    }
    if (branchOutcome.skippedForSms) {
      skippedForSms = true;
    }
    if (branchOutcome.notice) {
      notice = branchOutcome.notice;
      noticeType = branchOutcome.noticeType || 'warning';
    }
  }

  // 3. Exchange date & quantity (after branch cascade, since CCB resets BOOKING_DATE on district change)
  POST_BRANCH_FIELD_CONFIGS.forEach(({ key, dataKey, label }) => {
    const value = safeData[dataKey] == null ? '' : String(safeData[dataKey]).trim();
    if (!value) {
      return;
    }

    let fillVal = value;
    let qtyNotice = '';

    if (key === 'appointmentQuantity') {
      const savedQty = Number(value);
      const pageMax = getCcbMaxQuantity();
      if (pageMax && Number.isInteger(savedQty) && savedQty > 0) {
        if (savedQty > pageMax) {
          fillVal = String(pageMax);
          qtyNotice = `已按当前品种上限自动调整数量为 ${pageMax}（原配置 ${savedQty}）`;
        } else if (savedQty < pageMax) {
          qtyNotice = `已填数量 ${savedQty}（当前页面上限 ${pageMax}，留空可默认满额）`;
        }
      }
    }

    if (fillSingleField(key, fillVal, usedElements)) {
      filled.push(label);
      if (qtyNotice && !notice) {
        notice = qtyNotice;
        noticeType = 'warning';
      }
      if (key === 'appointmentDate') {
        const allowedWeek = (document.getElementById('CheckWeek_input')?.value || '').trim();
        const compactDate = value.replace(/-/g, '');
        if (allowedWeek && /^\d{8}(,\d{8})*$/.test(allowedWeek) && !allowedWeek.includes(compactDate)) {
          if (!notice) {
            notice = `已填信息，但所选兑换日期（${value}）该网点可能不营业，请核对`;
            noticeType = 'warning';
          }
        }
      }
    } else if (!options.branchOnly) {
      unmatched.push(label);
    }
  });

  // 4. Auto-check CCB authorization checkbox (#NOTICECHECK) to enable submit button
  if (filled.length > 0 || skippedForSms) {
    ensureCcbAgreementChecked();
  }

  // 5. Auto-focus captcha or SMS code box to save manual clicks
  let focusedCaptcha = false;
  if (options.focusSmsAfterBranch) {
    focusedCaptcha = focusSmsCodeInput();
  } else if (filled.length > 0 && !options.branchOnly) {
    focusedCaptcha = focusCaptchaInput();
  }

  if (options.branchOnly && activeTarget && filled.includes('预约网点') && !notice) {
    const targetLabel = helper ? helper.formatBranchTarget(activeTarget) : activeTarget.branch;
    notice = `已切换网点：${targetLabel}`;
    noticeType = 'success';
  }

  return {
    success: filled.length > 0,
    filled,
    unmatched,
    focusedCaptcha,
    soldOut,
    skippedForSms,
    notice,
    noticeType
  };
}

// ============================================================================
// Floating Quick-Fill Bar & Keyboard Shortcuts (Top Frame on Bank Pages Only)
// ============================================================================

const TOOLBAR_HOST_ID = 'jnb-quick-toolbar-host';
let toolbarMounted = false;
let toolbarCollapsed = false;
let toolbarShadowRoot = null;
let cachedInfoList = [];
let activePersonIndex = 0;
let activeBranchIndex = 0;
const soldOutBranchKeys = new Set();
let pendingSmsAutoBranch = null;
let smsWatcherObserver = null;
let smsWatcherTimer = null;
let lastAutoTriggeredFlowId = '';

/**
 * Stops watching for CCB post-SMS #FLOWID readiness.
 */
function disarmCcbSmsWatcher() {
  pendingSmsAutoBranch = null;
  if (smsWatcherObserver) {
    smsWatcherObserver.disconnect();
    smsWatcherObserver = null;
  }
  if (smsWatcherTimer) {
    clearInterval(smsWatcherTimer);
    smsWatcherTimer = null;
  }
}

/**
 * Watches CCB #FLOWID / #to_code after basic fill; as soon as SMS succeeds,
 * automatically selects the target branch, fills exchange date, and focuses #MOBILE_CODE.
 * @param {Record<string, unknown>} person
 * @param {number} branchIndex
 * @param {number} [personIndex]
 */
function armCcbSmsWatcher(person, branchIndex, personIndex = activePersonIndex) {
  disarmCcbSmsWatcher();
  if (!person || !isCcbSmsPending()) {
    return;
  }
  const helper = globalThis.JNBHelper;
  const targets = helper ? helper.getRecordBranchTargets(person) : [];
  if (targets.length === 0) {
    return;
  }

  pendingSmsAutoBranch = {
    person,
    branchIndex,
    personIndex,
    armedAt: Date.now()
  };

  const checkAndTrigger = () => {
    if (!pendingSmsAutoBranch) {
      disarmCcbSmsWatcher();
      return;
    }
    if (Date.now() - pendingSmsAutoBranch.armedAt > 180000) {
      disarmCcbSmsWatcher();
      return;
    }

    const flowId = document.getElementById('FLOWID');
    const flowVal = flowId ? String(flowId.value || '').trim() : '';
    if (!flowVal || flowVal === lastAutoTriggeredFlowId) {
      return;
    }

    lastAutoTriggeredFlowId = flowVal;
    const task = pendingSmsAutoBranch;
    disarmCcbSmsWatcher();

    setToolbarStatus('短信已发送，正在自动选网点...', 'info');
    fillFormAsync(task.person, {
      branchIndex: task.branchIndex,
      forceBranch: true,
      branchOnly: true,
      focusSmsAfterBranch: true
    }).then(result => {
      if (result.soldOut) {
        soldOutBranchKeys.add(`${task.person.idCard || task.personIndex}:${task.branchIndex}`);
        renderToolbar();
        setToolbarStatus(result.notice || '⚠️ 首选网点已售完，请按 Alt+N 切下一个！', 'warning');
        return;
      }
      if (result.filled.includes('预约网点')) {
        if (result.notice) {
          setToolbarStatus(`短信已发！${result.notice}`, result.noticeType || 'warning');
        } else {
          setToolbarStatus('短信已发！已自动选好网点与日期，请输入短信验证码', 'success');
        }
        return;
      }
      reportToolbarResult(result, '短信已发：');
    }).catch(err => {
      console.error('短信后自动选网点失败:', err);
      setToolbarStatus('自动选网点失败，请点击浮条网点重试', 'error');
    });
  };

  const smsBtn = document.getElementById('to_code');
  if (smsBtn && typeof MutationObserver !== 'undefined') {
    smsWatcherObserver = new MutationObserver(checkAndTrigger);
    smsWatcherObserver.observe(smsBtn, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true
    });
  }

  smsWatcherTimer = setInterval(checkAndTrigger, 250);
}

/**
 * Checks whether the current document is a bank reservation page (or local test page).
 * @returns {boolean}
 */
function isBankReservationPage() {
  const host = (window.location && window.location.hostname) || '';
  if (BANK_HOST_PATTERNS.some(pattern => pattern.test(host))) {
    return true;
  }

  const knownFormSelectors = [
    '#USR_NM',
    '#CRDT_NO',
    '#MBLPH_NO',
    '#identNo',
    'input[id^="txt_name_"]',
    'input[id^="txt_identitynumber_"]',
    '#BOOKING_NUM'
  ];

  for (const selector of knownFormSelectors) {
    if (document.querySelector(selector)) {
      return true;
    }
  }

  return false;
}

/**
 * Updates the status line inside the floating quick-fill toolbar.
 * @param {string} message
 * @param {'info'|'success'|'warning'|'error'} [level='info']
 */
function setToolbarStatus(message, level = 'info') {
  if (!toolbarShadowRoot) {
    return;
  }
  const el = toolbarShadowRoot.getElementById('jnb-status');
  if (!el) {
    return;
  }
  el.textContent = message;
  el.className = `status ${level}`;
}

/**
 * Renders the floating toolbar contents from cachedInfoList.
 */
function renderToolbar() {
  if (!toolbarShadowRoot) {
    return;
  }
  const helper = globalThis.JNBHelper;
  const panel = toolbarShadowRoot.getElementById('jnb-panel');
  const toggleBtn = toolbarShadowRoot.getElementById('jnb-toggle');
  const peopleWrap = toolbarShadowRoot.getElementById('jnb-people');
  const branchesSection = toolbarShadowRoot.getElementById('jnb-branches-section');
  const branchesWrap = toolbarShadowRoot.getElementById('jnb-branches');

  if (!panel || !toggleBtn || !peopleWrap || !branchesSection || !branchesWrap) {
    return;
  }

  panel.classList.toggle('collapsed', toolbarCollapsed);
  toggleBtn.textContent = toolbarCollapsed ? '+' : '−';
  toggleBtn.title = toolbarCollapsed ? '展开 (Alt+H)' : '收起 (Alt+H)';

  peopleWrap.innerHTML = '';
  branchesWrap.innerHTML = '';

  if (cachedInfoList.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-msg';
    empty.textContent = '暂无预约人，请先在插件弹窗添加';
    peopleWrap.appendChild(empty);
    branchesSection.style.display = 'none';
    return;
  }

  if (activePersonIndex >= cachedInfoList.length) {
    activePersonIndex = 0;
  }

  cachedInfoList.forEach((person, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill person-pill${idx === activePersonIndex ? ' active' : ''}`;
    const keyHint = idx < 4 ? `${idx + 1}.` : '';
    btn.textContent = `${keyHint}${person.userName || '未命名'}`;
    btn.title = idx < 4 ? `点击填写（快捷键 Alt+${idx + 1}）` : '点击填写';
    btn.addEventListener('click', () => triggerToolbarFillPerson(idx));
    peopleWrap.appendChild(btn);
  });

  const activePerson = cachedInfoList[activePersonIndex];
  const branchTargets = helper ? helper.getRecordBranchTargets(activePerson) : [];

  if (branchTargets.length === 0) {
    branchesSection.style.display = 'none';
    return;
  }

  if (activeBranchIndex >= branchTargets.length) {
    activeBranchIndex = 0;
  }

  branchesSection.style.display = 'block';

  branchTargets.forEach((target, bIdx) => {
    const key = `${activePerson.idCard || activePersonIndex}:${bIdx}`;
    const isSoldOut = soldOutBranchKeys.has(key);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill branch-pill${bIdx === activeBranchIndex ? ' active' : ''}${isSoldOut ? ' sold-out' : ''}`;
    const shortName = helper ? helper.formatShortBranchLabel(target) : target.branch;
    btn.textContent = `${bIdx + 1}.${shortName}${isSoldOut ? '(0)' : ''}`;
    btn.title = helper ? helper.formatBranchTarget(target) : target.branch;
    btn.addEventListener('click', () => triggerToolbarSwitchBranch(bIdx));
    branchesWrap.appendChild(btn);
  });

  if (branchTargets.length > 1) {
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'pill next-pill';
    nextBtn.textContent = '下一个 ⏭';
    nextBtn.title = '切换下一个备选网点 (Alt+N)';
    nextBtn.addEventListener('click', () => triggerToolbarNextBranch());
    branchesWrap.appendChild(nextBtn);
  }
}

/**
 * Formats an async fill result for the floating toolbar status line.
 * @param {any} result
 * @param {string} fallbackPrefix
 */
function reportToolbarResult(result, fallbackPrefix) {
  if (!result) {
    setToolbarStatus('未找到可填写表单', 'error');
    return;
  }
  if (result.notice) {
    setToolbarStatus(result.notice, result.noticeType || 'warning');
    return;
  }
  if (result.filled.length > 0 && result.unmatched.length === 0) {
    const suffix = result.focusedCaptcha ? '，已聚焦验证码' : '';
    setToolbarStatus(`${fallbackPrefix}已填 ${result.filled.length} 项${suffix}`, 'success');
  } else if (result.filled.length > 0) {
    setToolbarStatus(`已填 ${result.filled.length} 项；未匹配：${result.unmatched.join('、')}`, 'warning');
  } else {
    setToolbarStatus('当前页未匹配到可填字段', 'error');
  }
}

/**
 * Triggers full form fill for a given person index from toolbar or shortcut.
 * @param {number} personIndex
 */
async function triggerToolbarFillPerson(personIndex) {
  const person = cachedInfoList[personIndex];
  if (!person) {
    setToolbarStatus(`没有第 ${personIndex + 1} 条预约人记录`, 'warning');
    return;
  }

  activePersonIndex = personIndex;
  activeBranchIndex = 0;
  disarmCcbSmsWatcher();
  if (!String(document.getElementById('FLOWID')?.value || '').trim()) {
    lastAutoTriggeredFlowId = '';
  }
  renderToolbar();
  setToolbarStatus(`正在填写 ${person.userName}...`, 'info');

  const result = await fillFormAsync(person, { branchIndex: activeBranchIndex, forceBranch: false });
  if (result.skippedForSms) {
    armCcbSmsWatcher(person, activeBranchIndex, personIndex);
  }
  if (result.soldOut) {
    soldOutBranchKeys.add(`${person.idCard || personIndex}:${activeBranchIndex}`);
    renderToolbar();
  }
  reportToolbarResult(result, `${person.userName}：`);
}

/**
 * Triggers switching only to a specific backup branch for the active person.
 * @param {number} branchIndex
 */
async function triggerToolbarSwitchBranch(branchIndex) {
  const helper = globalThis.JNBHelper;
  const person = cachedInfoList[activePersonIndex];
  if (!person) {
    setToolbarStatus('请先添加预约人信息', 'warning');
    return;
  }
  const branchTargets = helper ? helper.getRecordBranchTargets(person) : [];
  if (!branchTargets[branchIndex]) {
    setToolbarStatus('未配置该备选网点', 'warning');
    return;
  }

  activeBranchIndex = branchIndex;
  disarmCcbSmsWatcher();
  renderToolbar();
  const shortName = helper.formatShortBranchLabel(branchTargets[branchIndex]);
  setToolbarStatus(`正在切换网点：${shortName}...`, 'info');

  const result = await fillFormAsync(person, { branchIndex, forceBranch: true, branchOnly: true });
  if (result.soldOut) {
    soldOutBranchKeys.add(`${person.idCard || activePersonIndex}:${branchIndex}`);
    renderToolbar();
  }
  reportToolbarResult(result, '');
}

/**
 * Cycles to the next backup branch for the active person.
 */
async function triggerToolbarNextBranch() {
  const helper = globalThis.JNBHelper;
  const person = cachedInfoList[activePersonIndex];
  if (!person) {
    setToolbarStatus('请先添加预约人信息', 'warning');
    return;
  }
  const branchTargets = helper ? helper.getRecordBranchTargets(person) : [];
  if (branchTargets.length === 0) {
    setToolbarStatus('当前预约人未配置备选网点', 'warning');
    return;
  }

  const nextIndex = (activeBranchIndex + 1) % branchTargets.length;
  await triggerToolbarSwitchBranch(nextIndex);
}

/**
 * Mounts the Shadow DOM floating toolbar on bank reservation pages.
 */
function mountFloatingToolbar() {
  if (toolbarMounted || window !== window.top || !document.body) {
    return;
  }
  if (document.getElementById(TOOLBAR_HOST_ID)) {
    toolbarMounted = true;
    return;
  }

  toolbarMounted = true;
  const host = document.createElement('div');
  host.id = TOOLBAR_HOST_ID;
  host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;';

  const shadow = host.attachShadow({ mode: 'open' });
  toolbarShadowRoot = shadow;

  shadow.innerHTML = `
    <style>
      .panel {
        width: 286px;
        background: rgba(255, 255, 255, 0.97);
        border: 1px solid rgba(26, 115, 232, 0.25);
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.16);
        overflow: hidden;
        color: #202124;
        font-size: 12px;
      }
      .panel.collapsed {
        width: auto;
      }
      .panel.collapsed .body {
        display: none;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 7px 10px;
        background: linear-gradient(135deg, #1a73e8, #1557b0);
        color: #fff;
        user-select: none;
      }
      .title {
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
      }
      .toggle-btn {
        border: none;
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
        width: 20px;
        height: 20px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        line-height: 18px;
        padding: 0;
      }
      .toggle-btn:hover {
        background: rgba(255, 255, 255, 0.32);
      }
      .body {
        padding: 8px 10px 9px;
      }
      .row-label {
        font-size: 11px;
        color: #5f6368;
        margin-bottom: 5px;
      }
      .section + .section {
        margin-top: 8px;
        padding-top: 7px;
        border-top: 1px solid #f0f0f0;
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .pill {
        border: 1px solid #dadce0;
        background: #f8f9fa;
        color: #202124;
        border-radius: 5px;
        padding: 4px 8px;
        font-size: 11px;
        cursor: pointer;
        max-width: 130px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        transition: all 0.12s ease;
      }
      .pill:hover {
        border-color: #1a73e8;
        color: #1a73e8;
        background: #e8f0fe;
      }
      .person-pill.active {
        background: #1a73e8;
        border-color: #1a73e8;
        color: #fff;
      }
      .branch-pill.active {
        background: #e6f4ea;
        border-color: #34a853;
        color: #137333;
        font-weight: 600;
      }
      .branch-pill.sold-out {
        background: #fce8e6;
        border-color: #ea4335;
        color: #c5221f;
        text-decoration: line-through;
      }
      .next-pill {
        background: #fef7e0;
        border-color: #f9ab00;
        color: #b06000;
        font-weight: 600;
      }
      .next-pill:hover {
        background: #feefc3;
        color: #8c4b00;
      }
      .empty-msg {
        color: #80868b;
        font-size: 11px;
      }
      .status {
        margin-top: 8px;
        padding: 5px 7px;
        border-radius: 5px;
        font-size: 11px;
        line-height: 1.35;
        background: #f1f3f4;
        color: #5f6368;
      }
      .status.success {
        background: #e6f4ea;
        color: #137333;
      }
      .status.warning {
        background: #fef7e0;
        color: #b06000;
      }
      .status.error {
        background: #fce8e6;
        color: #c5221f;
      }
    </style>
    <div id="jnb-panel" class="panel">
      <div class="header">
        <span class="title">纪念币快捷浮条</span>
        <button id="jnb-toggle" class="toggle-btn" type="button" title="收起 (Alt+H)">−</button>
      </div>
      <div class="body">
        <div class="section">
          <div class="row-label">预约人（快捷键 Alt+1~4）</div>
          <div id="jnb-people" class="pills"></div>
        </div>
        <div id="jnb-branches-section" class="section" style="display:none;">
          <div class="row-label">备选网点一键切（Alt+N 切下一个）</div>
          <div id="jnb-branches" class="pills"></div>
        </div>
        <div id="jnb-status" class="status info">就绪：点击姓名或按 Alt+1 立即填表</div>
      </div>
    </div>
  `;

  shadow.getElementById('jnb-toggle').addEventListener('click', () => {
    toolbarCollapsed = !toolbarCollapsed;
    renderToolbar();
  });

  document.body.appendChild(host);

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get('infoList', (result) => {
      cachedInfoList = Array.isArray(result?.infoList) ? result.infoList : [];
      renderToolbar();
    });

    if (chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName === 'local' && changes.infoList) {
          cachedInfoList = Array.isArray(changes.infoList.newValue) ? changes.infoList.newValue : [];
          soldOutBranchKeys.clear();
          renderToolbar();
        }
      });
    }
  } else {
    renderToolbar();
  }

  // Page-level keyboard shortcuts (uses event.code so macOS Option+1..4 works reliably)
  window.addEventListener('keydown', (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    if (event.code === 'Digit1' || event.code === 'Digit2' || event.code === 'Digit3' || event.code === 'Digit4') {
      event.preventDefault();
      event.stopPropagation();
      const idx = Number(event.code.slice(5)) - 1;
      triggerToolbarFillPerson(idx);
      return;
    }

    if (event.code === 'KeyN') {
      event.preventDefault();
      event.stopPropagation();
      triggerToolbarNextBranch();
      return;
    }

    if (event.code === 'KeyH') {
      event.preventDefault();
      event.stopPropagation();
      toolbarCollapsed = !toolbarCollapsed;
      renderToolbar();
    }
  }, true);
}

/**
 * Initializes the floating toolbar on bank pages (with brief retry for SPA pages).
 */
function initToolbarIfBankPage() {
  if (window !== window.top) {
    return;
  }

  const tryMount = () => {
    if (toolbarMounted) {
      return true;
    }
    if (document.body && isBankReservationPage()) {
      mountFloatingToolbar();
      return true;
    }
    return false;
  };

  if (tryMount()) {
    return;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      tryMount();
    }, { once: true });
  }

  // Brief SPA check (for Vue/React bank portals that render inputs asynchronously)
  let attempts = 0;
  const timer = setInterval(() => {
    attempts++;
    if (tryMount() || attempts >= 10) {
      clearInterval(timer);
    }
  }, 600);
}

initToolbarIfBankPage();

// ============================================================================
// Extension Message Listener (from popup.js)
// ============================================================================

if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (!request || (request.action !== 'fillPersonalInfo' && request.action !== 'switchBranch')) {
      return false;
    }

    const isSwitchOnly = request.action === 'switchBranch';
    const isTopFrame = window === window.top;
    const requestedBranchIdx = Number.isInteger(request.branchIndex) && request.branchIndex >= 0
      ? request.branchIndex
      : 0;

    disarmCcbSmsWatcher();

    fillFormAsync(request.data, {
      branchIndex: requestedBranchIdx,
      forceBranch: isSwitchOnly,
      branchOnly: isSwitchOnly
    }).then(result => {
      if (result.skippedForSms) {
        armCcbSmsWatcher(request.data, requestedBranchIdx);
      }
      if (isTopFrame && toolbarMounted) {
        reportToolbarResult(result, '');
      }

      if (result.filled.length > 0 || result.soldOut || result.skippedForSms) {
        sendResponse(result);
        return;
      }

      if (isTopFrame) {
        setTimeout(() => {
          sendResponse(result);
        }, 180);
      }
    }).catch(err => {
      console.error('表单填写失败:', err);
      if (isTopFrame) {
        sendResponse({
          success: false,
          filled: [],
          unmatched: [],
          focusedCaptcha: false,
          notice: '填写过程出错，请刷新页面重试',
          noticeType: 'error'
        });
      }
    });

    return true;
  });
}
