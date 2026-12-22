const PHONE_REG = /^1[3-9]\d{9}$/;
const QUANTITY_REG = /^[1-9]\d*$/;

let notificationHideTimer = null;
let notificationRemoveTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  loadInfoList();

  document.getElementById('addNewInfo').addEventListener('click', () => {
    chrome.windows.create({
      url: 'edit.html?mode=add',
      type: 'popup',
      width: 390,
      height: 590,
      left: window.screenX + window.outerWidth - 390,
      top: window.screenY
    });
  });

  document.getElementById('exportData').addEventListener('click', exportData);
  document.getElementById('importData').addEventListener('click', importData);
  document.getElementById('helpBtn').addEventListener('click', showHelp);

  chrome.runtime.onMessage.addListener((request) => {
    if (request && request.action === 'refreshList') {
      loadInfoList();
    }
  });

  const toggleBtn = document.getElementById('toggleBankLinks');
  const content = document.querySelector('.bank-links-content');
  const toggleIcon = document.querySelector('.toggle-icon');

  chrome.storage.local.get('bankLinksExpanded', (result) => {
    if (result.bankLinksExpanded) {
      content.style.display = 'grid';
      toggleIcon.classList.add('active');
    }
  });

  toggleBtn.addEventListener('click', () => {
    const isHidden = content.style.display === 'none';
    content.style.display = isHidden ? 'grid' : 'none';
    toggleIcon.classList.toggle('active');
    chrome.storage.local.set({ bankLinksExpanded: isHidden });
  });
});

/**
 * Loads saved records from local storage and renders the list.
 * @param {Function} [callback]
 */
function loadInfoList(callback) {
  const helper = globalThis.JNBHelper;
  const infoList = document.getElementById('infoList');
  infoList.innerHTML = '';

  chrome.storage.local.get('infoList', (result) => {
    const list = result.infoList || [];

    if (list.length === 0) {
      infoList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <div class="empty-text">暂无保存的信息</div>
          <div class="empty-hint">点击右上角"+"添加信息</div>
        </div>
      `;
    } else {
      list.forEach((info, index) => {
        const div = document.createElement('div');
        div.className = 'info-item';

        const branchTargets = helper.getRecordBranchTargets(info);
        const branchDisplay = branchTargets.length > 0
          ? branchTargets.map((t, idx) => `${idx + 1}.${helper.formatShortBranchLabel(t)}`).join(' / ')
          : '';

        const shortcutTag = index < 4 ? ` [Alt+${index + 1}]` : '';
        const fields = [
          `姓名：${info.userName || ''}${shortcutTag}`,
          `证件号：${info.idCard || ''}`,
          `手机号：${info.phone || ''}`
        ];

        if (branchDisplay) {
          fields.push(`网点(${branchTargets.length})：${branchDisplay}`);
        }
        if (info.appointmentQuantity) {
          fields.push(`预约数量：${info.appointmentQuantity}`);
        }
        if (info.appointmentDate) {
          fields.push(`兑换日期：${info.appointmentDate}`);
        }

        fields.forEach(text => {
          const line = document.createElement('div');
          line.className = 'info-text';
          line.textContent = text;
          div.appendChild(line);
        });

        if (branchTargets.length > 0) {
          const chipsWrap = document.createElement('div');
          chipsWrap.className = 'branch-chips';
          branchTargets.forEach((target, branchIdx) => {
            const chip = document.createElement('button');
            chip.className = 'branch-chip';
            chip.type = 'button';
            chip.title = `点击单独切换到：${helper.formatBranchTarget(target)}`;
            chip.textContent = `${branchIdx + 1}.${helper.formatShortBranchLabel(target)}`;
            chip.addEventListener('click', () => switchBranchOnly(info, branchIdx));
            chipsWrap.appendChild(chip);
          });
          div.appendChild(chipsWrap);
        }

        const actions = document.createElement('div');
        actions.className = 'info-actions';

        const fillBtn = document.createElement('button');
        fillBtn.className = 'fill-btn';
        fillBtn.textContent = '填写';
        fillBtn.addEventListener('click', () => fillInfo(info, 0));

        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = '编辑';
        editBtn.addEventListener('click', () => {
          chrome.windows.create({
            url: `edit.html?mode=edit&index=${index}`,
            type: 'popup',
            width: 390,
            height: 590,
            left: window.screenX + window.outerWidth - 390,
            top: window.screenY
          });
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '删除';
        deleteBtn.addEventListener('click', () => {
          if (confirm('确定要删除这条信息吗？')) {
            list.splice(index, 1);
            chrome.storage.local.set({ infoList: list }, () => {
              showNotification('删除成功！', 'success');
              loadInfoList();
            });
          }
        });

        actions.appendChild(fillBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        div.appendChild(actions);

        infoList.appendChild(div);
      });
    }

    if (typeof callback === 'function') {
      callback();
    }
  });
}

/**
 * Formats response feedback from content.js into a concise user notification.
 * @param {any} response
 */
function reportContentResponse(response) {
  const filled = Array.isArray(response?.filled) ? response.filled : [];
  const unmatched = Array.isArray(response?.unmatched) ? response.unmatched : [];
  const notice = typeof response?.notice === 'string' ? response.notice : '';

  if (notice) {
    const level = response?.noticeType || (filled.length > 0 ? 'warning' : 'error');
    showNotification(notice, level, 3800);
    return;
  }

  if (filled.length > 0 && unmatched.length === 0) {
    const focusSuffix = response?.focusedCaptcha ? '，已聚焦验证码框' : '';
    showNotification(`已填写全部 ${filled.length} 项（${filled.join('、')}）${focusSuffix}`, 'success', 2800);
  } else if (filled.length > 0 && unmatched.length > 0) {
    showNotification(`已填 ${filled.length} 项（${filled.join('、')}）；未匹配：${unmatched.join('、')}`, 'warning', 3800);
  } else {
    showNotification('未在当前页面找到可填写字段', 'error', 2500);
  }
}

/**
 * Sends personal info to the active tab and reports actual matched/unmatched fields.
 * @param {Record<string, unknown>} info
 * @param {number} [branchIndex=0]
 */
function fillInfo(info, branchIndex = 0) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]?.id) {
      showNotification('无法获取当前标签页，请刷新后重试', 'error');
      return;
    }

    chrome.tabs.sendMessage(tabs[0].id, {
      action: 'fillPersonalInfo',
      data: info,
      branchIndex
    }, (response) => {
      if (chrome.runtime.lastError) {
        console.error('消息发送错误:', chrome.runtime.lastError);
        showNotification('连接失败，请刷新页面后重试', 'error');
        return;
      }

      reportContentResponse(response);
    });
  });
}

/**
 * Switches only the branch cascade (plus date/quantity) to a specific backup branch index.
 * @param {Record<string, unknown>} info
 * @param {number} branchIndex
 */
function switchBranchOnly(info, branchIndex) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]?.id) {
      showNotification('无法获取当前标签页，请刷新后重试', 'error');
      return;
    }

    chrome.tabs.sendMessage(tabs[0].id, {
      action: 'switchBranch',
      data: info,
      branchIndex
    }, (response) => {
      if (chrome.runtime.lastError) {
        console.error('消息发送错误:', chrome.runtime.lastError);
        showNotification('连接失败，请刷新页面后重试', 'error');
        return;
      }

      reportContentResponse(response);
    });
  });
}

/**
 * Shows a toast notification, cancelling any pending timers from previous notifications.
 * @param {string} message
 * @param {string} [type='info']
 * @param {number} [duration=2500]
 */
function showNotification(message, type = 'info', duration = 2500) {
  if (notificationHideTimer) {
    clearTimeout(notificationHideTimer);
    notificationHideTimer = null;
  }
  if (notificationRemoveTimer) {
    clearTimeout(notificationRemoveTimer);
    notificationRemoveTimer = null;
  }

  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  requestAnimationFrame(() => {
    notification.classList.add('show');
    notificationHideTimer = setTimeout(() => {
      notification.classList.remove('show');
      notificationRemoveTimer = setTimeout(() => {
        notification.remove();
        notificationRemoveTimer = null;
      }, 300);
      notificationHideTimer = null;
    }, duration);
  });
}

function showHelp() {
  showNotification('银行页右下角有浮条，也可按 Alt+1~4 填人、Alt+N 切换备选网点；建行需先获取短信再切网点', 'info', 4200);
}

function exportData() {
  chrome.storage.local.get('infoList', (result) => {
    const data = JSON.stringify(result.infoList || [], null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '纪念币快速预约.json';
    a.click();
    URL.revokeObjectURL(url);
    showNotification('导出成功！', 'success');
  });
}

/**
 * Normalizes and validates an imported record object.
 * @param {unknown} raw
 * @returns {Record<string, unknown>|null}
 */
function normalizeImportedRecord(raw) {
  const helper = globalThis.JNBHelper;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const userName = typeof raw.userName === 'string' ? raw.userName.trim() : '';
  const idCheck = helper.isValidChineseIdCard(raw.idCard);
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const appointmentQuantity = raw.appointmentQuantity == null ? '' : String(raw.appointmentQuantity).trim();
  const normalizedDate = helper.normalizeDateInput(raw.appointmentDate);

  if (!userName || !idCheck.valid || !PHONE_REG.test(phone)) {
    return null;
  }

  if (appointmentQuantity && !QUANTITY_REG.test(appointmentQuantity)) {
    return null;
  }

  if (raw.appointmentDate && normalizedDate === null) {
    return null;
  }

  const branchTargets = helper.getRecordBranchTargets(raw);

  return {
    userName,
    idCard: idCheck.normalized,
    phone,
    appointmentBranch: branchTargets.length > 0 ? branchTargets[0].branch : '',
    branchTargets,
    appointmentQuantity,
    appointmentDate: normalizedDate || ''
  };
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (!Array.isArray(data)) {
          throw new Error('Invalid data format');
        }

        chrome.storage.local.get('infoList', (result) => {
          const existingList = Array.isArray(result.infoList) ? result.infoList : [];
          const seenIdCards = new Set(
            existingList.map(item => String(item.idCard || '').trim().toUpperCase()).filter(Boolean)
          );

          const added = [];
          let invalidCount = 0;
          let duplicateCount = 0;

          data.forEach(item => {
            const normalized = normalizeImportedRecord(item);
            if (!normalized) {
              invalidCount++;
              return;
            }
            if (seenIdCards.has(normalized.idCard)) {
              duplicateCount++;
              return;
            }
            seenIdCards.add(normalized.idCard);
            added.push(normalized);
          });

          if (added.length === 0 && duplicateCount > 0) {
            showNotification(`未新增：跳过重复 ${duplicateCount} 条` + (invalidCount > 0 ? `，无效 ${invalidCount} 条` : ''), 'warning', 3000);
            return;
          }

          if (added.length === 0) {
            showNotification('数据格式错误或无有效记录！', 'error');
            return;
          }

          const mergedList = existingList.concat(added);
          chrome.storage.local.set({ infoList: mergedList }, () => {
            const notes = [];
            if (duplicateCount > 0) notes.push(`跳过重复 ${duplicateCount} 条`);
            if (invalidCount > 0) notes.push(`无效 ${invalidCount} 条`);
            const suffix = notes.length > 0 ? `（${notes.join('，')}）` : '';
            showNotification(`成功导入 ${added.length} 条${suffix}`, 'success', 3000);
            loadInfoList();
          });
        });
      } catch (err) {
        showNotification('数据格式错误或无有效记录！', 'error');
      }
    };

    reader.readAsText(file);
  };

  input.click();
}
