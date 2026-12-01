
  let activeDate = new Date(2024, 9, 18); // Oct 18, 2024

  function formatDate(d) {
    const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  }

  function shiftDay(offset) {
    activeDate.setDate(activeDate.getDate() + offset);
    document.getElementById('current-date-display').innerText = formatDate(activeDate);
    showToast('Viewing ' + formatDate(activeDate), 'calendar_month');
  }

  function switchTab(tab) {
    const dailySec = document.getElementById('tab-content-daily');
    const reqSec = document.getElementById('tab-content-requests');
    const btnDaily = document.getElementById('tab-btn-daily');
    const btnReq = document.getElementById('tab-btn-requests');

    if (tab === 'daily') {
      dailySec.classList.remove('hidden');
      reqSec.classList.add('hidden');
      btnDaily.className = 'flex items-center gap-space-xs px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all bg-surface-card text-primary font-semibold shadow-xs';
      btnReq.className = 'flex items-center gap-space-xs px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all text-text-secondary hover:text-text-primary';
    } else {
      dailySec.classList.add('hidden');
      reqSec.classList.remove('hidden');
      btnReq.className = 'flex items-center gap-space-xs px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all bg-surface-card text-primary font-semibold shadow-xs';
      btnDaily.className = 'flex items-center gap-space-xs px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all text-text-secondary hover:text-text-primary';
    }
  }

  function stepVal(mealType, memberId, delta) {
    const id = 'val-' + mealType + '-' + memberId;
    const elem = document.getElementById(id);
    if (!elem) return;
    let curr = parseFloat(elem.innerText) || 0;
    curr = Math.max(0, Math.min(3, curr + delta));
    elem.innerText = curr.toFixed(1);
    recalculateMemberRow(memberId);
  }

  function zeroRow(memberId) {
    ['bf', 'lu', 'di'].forEach(type => {
      const elem = document.getElementById('val-' + type + '-' + memberId);
      if (elem) elem.innerText = '0.0';
    });
    const guest = document.getElementById('val-gu-' + memberId);
    if (guest) guest.value = 0;
    recalculateMemberRow(memberId);
    showToast('Member #' + memberId + ' marked absent today', 'person_off');
  }

  function recalculateMemberRow(memberId) {
    const bf = parseFloat(document.getElementById('val-bf-' + memberId)?.innerText) || 0;
    const lu = parseFloat(document.getElementById('val-lu-' + memberId)?.innerText) || 0;
    const di = parseFloat(document.getElementById('val-di-' + memberId)?.innerText) || 0;
    const gu = parseFloat(document.getElementById('val-gu-' + memberId)?.value) || 0;
    const total = bf + lu + di + gu;
    const rowTot = document.getElementById('val-tot-' + memberId);
    if (rowTot) rowTot.innerText = total.toFixed(1);
    recalculateTotals();
  }

  function recalculateTotals() {
    let tBf = 0, tLu = 0, tDi = 0, tGu = 0;
    for (let i = 1; i <= 12; i++) {
      tBf += parseFloat(document.getElementById('val-bf-' + i)?.innerText) || 0;
      tLu += parseFloat(document.getElementById('val-lu-' + i)?.innerText) || 0;
      tDi += parseFloat(document.getElementById('val-di-' + i)?.innerText) || 0;
      tGu += parseFloat(document.getElementById('val-gu-' + i)?.value) || 0;
    }
    const grand = tBf + tLu + tDi + tGu;

    document.getElementById('sum-bf').innerText = tBf.toFixed(1);
    document.getElementById('sum-lu').innerText = tLu.toFixed(1);
    document.getElementById('sum-di').innerText = tDi.toFixed(1);
    document.getElementById('sum-gu').innerText = tGu.toFixed(1);
    document.getElementById('sum-grand').innerText = grand.toFixed(1);

    document.getElementById('stat-breakfast').innerText = tBf.toFixed(1);
    document.getElementById('stat-lunch').innerText = tLu.toFixed(1);
    document.getElementById('stat-dinner').innerText = tDi.toFixed(1);
    document.getElementById('stat-grand').innerText = grand.toFixed(1);
    document.getElementById('bar-total-meals').innerText = grand.toFixed(1) + ' meals';
  }

  function bulkSetAll(val) {
    for (let i = 1; i <= 12; i++) {
      ['bf', 'lu', 'di'].forEach(type => {
        const elem = document.getElementById('val-' + type + '-' + i);
        if (elem) elem.innerText = val.toFixed(1);
      });
      const rowTot = document.getElementById('val-tot-' + i);
      const guest = parseFloat(document.getElementById('val-gu-' + i)?.value) || 0;
      if (rowTot) rowTot.innerText = (val * 3 + guest).toFixed(1);
    }
    recalculateTotals();
    showToast('Applied 1.0 to all breakfast, lunch & dinner', 'done_all');
  }

  function bulkSetMeal(type, val) {
    const code = type === 'lunch' ? 'lu' : 'di';
    for (let i = 1; i <= 12; i++) {
      const elem = document.getElementById('val-' + code + '-' + i);
      if (elem) elem.innerText = val.toFixed(1);
      recalculateMemberRow(i);
    }
    showToast('All ' + type + ' counts set to ' + val.toFixed(1), 'restaurant');
  }

  function bulkResetDay() {
    for (let i = 1; i <= 12; i++) {
      ['bf', 'lu', 'di'].forEach(t => {
        const elem = document.getElementById('val-' + t + '-' + i);
        if (elem) elem.innerText = '0.0';
      });
      const gu = document.getElementById('val-gu-' + i);
      if (gu) gu.value = 0;
      recalculateMemberRow(i);
    }
    showToast('Day counts reset to zero', 'restart_alt');
  }

  function filterMembers() {
    const query = document.getElementById('member-search').value.toLowerCase();
    const rows = document.querySelectorAll('.member-row');
    rows.forEach(r => {
      const name = r.getAttribute('data-name').toLowerCase();
      const room = r.getAttribute('data-room').toLowerCase();
      if (name.includes(query) || room.includes(query)) {
        r.style.display = '';
      } else {
        r.style.display = 'none';
      }
    });
  }

  function resolveRequest(reqId, status, msg) {
    const card = document.getElementById('request-card-' + reqId);
    if (!card) return;
    if (status === 'approved') {
      card.classList.add('bg-surface-mint-subtle', 'opacity-70');
      card.innerHTML = '<div class="p-4 flex items-center gap-2 text-secondary font-bold"><span class="material-symbols-outlined">check_circle</span> Request Approved & Synced!</div>';
      if (reqId === 2) {
        // Rafiqul is row 3 dinner 0
        const elem = document.getElementById('val-di-3');
        if (elem) elem.innerText = '0.0';
        recalculateMemberRow(3);
      } else if (reqId === 1) {
        // Mahir is row 2 lunch 1
        const elem = document.getElementById('val-lu-2');
        if (elem) elem.innerText = '1.0';
        recalculateMemberRow(2);
      }
    } else {
      card.classList.add('bg-error-container/30', 'opacity-70');
      card.innerHTML = '<div class="p-4 flex items-center gap-2 text-error font-bold"><span class="material-symbols-outlined">cancel</span> Request Rejected</div>';
    }
    showToast(msg, status === 'approved' ? 'check_circle' : 'cancel');
  }

  function saveMealsConfirm() {
    const grand = document.getElementById('sum-grand').innerText;
    showToast('Successfully locked ' + grand + ' meals for Oct 18!', 'check_circle');
  }

  function showToast(msg, icon) {
    const toast = document.getElementById('toast-notify');
    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');
    if (!toast) return;
    toastMsg.innerText = msg;
    if (icon) toastIcon.innerText = icon;
    toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    setTimeout(() => {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
    }, 2800);
  }
