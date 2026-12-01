
  // Member Selector Reactive Preview
  const memberSelect = document.getElementById('member-select');
  const previewContext = document.getElementById('member-context-card');
  const memberRoomTag = document.getElementById('member-room-tag');
  const memberBalBadge = document.getElementById('member-bal-badge');
  const memberPreviewLabel = document.getElementById('selected-member-preview');

  if (memberSelect) {
    memberSelect.addEventListener('change', function() {
      const selectedOption = this.options[this.selectedIndex];
      if (selectedOption.value) {
        const room = selectedOption.getAttribute('data-room');
        const balance = selectedOption.getAttribute('data-balance');
        const status = selectedOption.getAttribute('data-status');

        previewContext.classList.remove('hidden');
        memberRoomTag.textContent = room;
        memberBalBadge.textContent = balance;
        memberPreviewLabel.textContent = room;

        if (status === 'due') {
          memberBalBadge.className = 'px-2 py-0.5 rounded-[0.75rem] font-tabular-data text-body-sm font-semibold bg-error-container text-status-danger';
        } else if (status === 'positive') {
          memberBalBadge.className = 'px-2 py-0.5 rounded-[0.75rem] font-tabular-data text-body-sm font-semibold bg-surface-emerald-subtle text-secondary';
        } else {
          memberBalBadge.className = 'px-2 py-0.5 rounded-[0.75rem] font-tabular-data text-body-sm font-semibold bg-surface-dim text-text-secondary';
        }
      }
    });
  }

  // Quick Amount Preset Helper
  function setAmount(val) {
    const input = document.getElementById('deposit-amount');
    if (input) {
      input.value = val;
      input.focus();
    }
  }

  // File Upload Text Handler
  function updateUploadLabel(input) {
    const statusText = document.getElementById('upload-status-text');
    if (input.files && input.files[0]) {
      statusText.textContent = input.files[0].name + " attached";
      statusText.classList.add('text-primary');
    }
  }

  // Reset Form
  function resetDepositForm() {
    const form = document.getElementById('deposit-form');
    if (form) form.reset();
    if (previewContext) previewContext.classList.add('hidden');
    if (memberPreviewLabel) memberPreviewLabel.textContent = 'Select a resident';
    const uploadLabel = document.getElementById('upload-status-text');
    if (uploadLabel) {
      uploadLabel.textContent = 'Click to upload screenshot or slip';
      uploadLabel.classList.remove('text-primary');
    }
  }

  // Submit Deposit Micro-Interaction
  function submitDeposit() {
    const member = document.getElementById('member-select').value;
    const amount = document.getElementById('deposit-amount').value;

    if (!member || !amount || parseFloat(amount) <= 0) {
      showToast('Please select a member and enter a valid deposit amount.', true);
      return;
    }

    const sel = document.getElementById('member-select');
    const opt = sel.options[sel.selectedIndex];
    const memberName = opt.text.split('(')[0].trim();
    const room = opt.getAttribute('data-room') || '';
    const channelSel = document.getElementById('payment-channel');
    const channel = channelSel ? channelSel.options[channelSel.selectedIndex].text.split(' ')[0] : 'Cash';
    const trx = (document.getElementById('trx-id').value || '').trim() || 'CASH-' + Math.floor(1000 + Math.random() * 9000);
    const amtText = '৳' + parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 });
    const tbody = document.getElementById('deposit-tbody');
    const template = tbody && tbody.querySelector('tr');
    const saveBtn = document.querySelector('button[onclick="submitDeposit()"]');
    const finish = () => {
      if (template) {
        const row = template.cloneNode(true);
        const tds = row.querySelectorAll('td');
        tds[0].textContent = 'Just now';
        row.querySelector('.member-name').textContent = memberName;
        const roomEl = row.querySelector('.member-name').nextElementSibling;
        if (roomEl) roomEl.textContent = room;
        row.querySelector('.method-tag').textContent = channel;
        const trxEl = row.querySelector('.font-mono');
        if (trxEl) trxEl.textContent = trx;
        tds[3].textContent = '+' + amtText.replace('৳', '৳ ');
        tds[4].textContent = 'Tanvir H.';
        const receiptBtn = row.querySelector('button[onclick^="openReceiptModal"]');
        if (receiptBtn) receiptBtn.setAttribute('onclick', "openReceiptModal('Receipt #" + trx + "', '" + memberName.replace(/'/g, '') + "', '" + amtText + "', '" + channel + "')");
        row.classList.add('bg-surface-mint-subtle');
        tbody.insertBefore(row, tbody.firstChild);
        setTimeout(() => row.classList.remove('bg-surface-mint-subtle'), 1800);
      }
      showToast('Deposit of ' + amtText + ' recorded successfully!');
      resetDepositForm();
    };
    if (saveBtn) withLoading(saveBtn, 'Saving…', finish); else finish();
  }

  // Table Search Filter
  function filterLedgerTable() {
    const query = (document.getElementById('member-search').value || '').toLowerCase();
    const channelFilter = (document.getElementById('channel-filter').value || 'ALL');
    const rows = document.querySelectorAll('#deposit-tbody tr');

    rows.forEach(row => {
      const nameElem = row.querySelector('.member-name');
      const methodElem = row.querySelector('.method-tag');
      const name = nameElem ? nameElem.textContent.toLowerCase() : '';
      const method = methodElem ? methodElem.textContent : '';

      const matchesSearch = name.includes(query);
      const matchesMethod = (channelFilter === 'ALL' || method.toLowerCase().includes(channelFilter.toLowerCase()));

      if (matchesSearch && matchesMethod) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  // Row Delete Confirmation Action
  function confirmDelete(btn) {
    if (confirm('Are you sure you want to delete this deposit entry from the ledger? This will readjust the member balance immediately.')) {
      const row = btn.closest('tr');
      if (row) {
        row.remove();
        showToast('Ledger entry has been removed.');
      }
    }
  }

  // Receipt Modal Controls
  function openReceiptModal(title, member, amount, method) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-member').textContent = member;
    document.getElementById('modal-amount').textContent = amount;
    document.getElementById('modal-method').textContent = method;
    document.getElementById('receipt-modal').classList.remove('hidden');
  }

  function closeReceiptModal() {
    document.getElementById('receipt-modal').classList.add('hidden');
  }

  // Toast Notification
  function showToast(msg, isError) {
    const toast = document.getElementById('toast-notification');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = msg;
    if (isError) {
      toast.classList.remove('bg-text-primary');
      toast.classList.add('bg-status-danger');
    } else {
      toast.classList.remove('bg-status-danger');
      toast.classList.add('bg-text-primary');
    }

    toast.classList.remove('hidden');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3800);
  }
