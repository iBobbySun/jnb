let editNotificationTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  const helper = globalThis.JNBHelper;
  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get('mode');
  const indexParam = urlParams.get('index');
  const parsedIndex = indexParam !== null ? parseInt(indexParam, 10) : -1;
  const isEditMode = mode === 'edit' && !Number.isNaN(parsedIndex) && parsedIndex >= 0;

  document.getElementById('dialogTitle').textContent = isEditMode ? '编辑信息' : '添加信息';

  if (isEditMode) {
    chrome.storage.local.get('infoList', (result) => {
      const list = result.infoList || [];
      const info = list[parsedIndex];
      if (info) {
        document.getElementById('userName').value = info.userName || '';
        document.getElementById('idCard').value = info.idCard || '';
        document.getElementById('phone').value = info.phone || '';
        document.getElementById('appointmentBranch').value = helper.formatRecordBranchesToText(info);
        document.getElementById('appointmentQuantity').value = info.appointmentQuantity || '';
        document.getElementById('appointmentDate').value = helper.normalizeDateInput(info.appointmentDate) || '';
      }
    });
  }

  document.getElementById('saveInfo').addEventListener('click', () => {
    const rawBranches = document.getElementById('appointmentBranch').value;
    const branchTargets = helper.parseBranchTargets(rawBranches);
    const rawDate = document.getElementById('appointmentDate').value;
    const normalizedDate = helper.normalizeDateInput(rawDate);

    if (rawDate.trim() && normalizedDate === null) {
      showNotification('请输入正确的兑换日期（YYYY-MM-DD）');
      return;
    }

    const info = {
      userName: document.getElementById('userName').value.trim(),
      idCard: document.getElementById('idCard').value.trim().toUpperCase(),
      phone: document.getElementById('phone').value.trim(),
      appointmentBranch: branchTargets.length > 0 ? branchTargets[0].branch : '',
      branchTargets,
      appointmentQuantity: document.getElementById('appointmentQuantity').value.trim(),
      appointmentDate: normalizedDate || ''
    };

    if (!validateInfo(info)) return;

    chrome.storage.local.get('infoList', (result) => {
      const list = result.infoList || [];

      const isDuplicate = list.some((item, idx) => {
        if (isEditMode && idx === parsedIndex) return false;
        const existingId = String(item.idCard || '').trim().toUpperCase();
        return existingId === info.idCard;
      });

      if (isDuplicate) {
        showNotification('该身份证号已存在！');
        return;
      }

      if (isEditMode) {
        list[parsedIndex] = info;
      } else {
        list.push(info);
      }

      chrome.storage.local.set({ infoList: list }, () => {
        chrome.runtime.sendMessage({ action: 'refreshList' });
        window.close();
      });
    });
  });

  document.getElementById('cancelEdit').addEventListener('click', () => {
    window.close();
  });

  document.querySelector('.close-btn').addEventListener('click', () => {
    window.close();
  });
});

/**
 * Validates form fields before saving, including real 18-digit ID card checksum.
 * @param {{ userName: string, idCard: string, phone: string, appointmentQuantity: string }} info
 * @returns {boolean}
 */
function validateInfo(info) {
  if (!info.userName || !info.idCard || !info.phone) {
    showNotification('请填写姓名、身份证号和手机号！');
    return false;
  }

  const idCheck = globalThis.JNBHelper.isValidChineseIdCard(info.idCard);
  if (!idCheck.valid) {
    showNotification(idCheck.reason);
    return false;
  }

  const phoneReg = /^1[3-9]\d{9}$/;
  if (!phoneReg.test(info.phone)) {
    showNotification('请输入正确的11位手机号码');
    return false;
  }

  if (info.appointmentQuantity && !/^[1-9]\d*$/.test(info.appointmentQuantity)) {
    showNotification('请输入正确的预约数量（正整数）');
    return false;
  }

  return true;
}

/**
 * Displays a toast notification inside the edit popup, replacing any previous one.
 * @param {string} message
 */
function showNotification(message) {
  if (editNotificationTimer) {
    clearTimeout(editNotificationTimer);
    editNotificationTimer = null;
  }

  const existing = document.querySelector('.notification');
  if (existing) {
    existing.remove();
  }

  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  editNotificationTimer = setTimeout(() => {
    notification.remove();
    editNotificationTimer = null;
  }, 3200);
}
