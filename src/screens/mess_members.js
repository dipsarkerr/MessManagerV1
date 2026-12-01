
  function switchTab(target) {
    const dirView = document.getElementById('view-directory');
    const addView = document.getElementById('view-add');
    const dirBtn = document.getElementById('tab-btn-directory');
    const addBtn = document.getElementById('tab-btn-add');

    if (target === 'directory') {
      dirView.classList.remove('hidden');
      addView.classList.add('hidden');
      dirBtn.className = "flex items-center gap-2 px-space-md py-space-xs rounded-lg bg-surface-card text-text-primary font-label-md text-label-md font-semibold shadow-xs transition-all";
      addBtn.className = "flex items-center gap-2 px-space-md py-space-xs rounded-lg text-text-secondary hover:text-text-primary font-label-md text-label-md font-medium transition-all";
    } else {
      dirView.classList.add('hidden');
      addView.classList.remove('hidden');
      addBtn.className = "flex items-center gap-2 px-space-md py-space-xs rounded-lg bg-surface-card text-text-primary font-label-md text-label-md font-semibold shadow-xs transition-all";
      dirBtn.className = "flex items-center gap-2 px-space-md py-space-xs rounded-lg text-text-secondary hover:text-text-primary font-label-md text-label-md font-medium transition-all";
    }
  }

  let activeStatusFilter = 'all';

  function setFilterStatus(status) {
    activeStatusFilter = status;
    document.querySelectorAll('.status-btn').forEach(btn => {
      if (btn.dataset.status === status) {
        btn.className = "status-btn px-space-sm py-1 rounded-[0.125rem] text-label-sm font-label-sm text-text-primary bg-surface-card shadow-xs font-semibold transition-colors";
      } else {
        btn.className = "status-btn px-space-sm py-1 rounded-[0.125rem] text-label-sm font-label-sm text-text-secondary hover:text-text-primary transition-colors";
      }
    });
    filterMembers();
  }

  function filterMembers() {
    const query = (document.getElementById('member-search').value || '').toLowerCase();
    const selectedRoom = document.getElementById('room-filter').value;
    const rows = document.querySelectorAll('.member-row');
    let visibleCount = 0;

    rows.forEach(row => {
      const name = (row.dataset.name || '').toLowerCase();
      const phone = (row.dataset.phone || '').toLowerCase();
      const room = row.dataset.room || '';
      const status = row.dataset.status || '';

      const matchesSearch = !query || name.includes(query) || phone.includes(query) || room.includes(query);
      const matchesStatus = activeStatusFilter === 'all' || status === activeStatusFilter;
      const matchesRoom = !selectedRoom || room === selectedRoom;

      if (matchesSearch && matchesStatus && matchesRoom) {
        row.style.display = '';
        visibleCount++;
      } else {
        row.style.display = 'none';
      }
    });

    const indicator = document.getElementById('showing-indicator');
    if (indicator) {
      indicator.textContent = `Showing ${visibleCount} of ${rows.length} registered hostel residents`;
    }
  }

  function viewMemberLedger(name, balance, meals) {
    document.getElementById('modal-member-name').textContent = name;
    document.getElementById('modal-member-balance').textContent = balance;
    document.getElementById('modal-member-meals').textContent = meals;
    
    const balEl = document.getElementById('modal-member-balance');
    if (balance.startsWith('+')) {
      balEl.className = "font-headline-sm text-headline-sm font-bold text-secondary font-tabular-data";
    } else {
      balEl.className = "font-headline-sm text-headline-sm font-bold text-status-danger font-tabular-data";
    }

    document.getElementById('member-ledger-modal').classList.remove('hidden');
  }

  function closeMemberLedger() {
    document.getElementById('member-ledger-modal').classList.add('hidden');
  }

  function editMemberModal(name, room) {
    showToast(`Editing records for ${name} (${room})`);
  }

  function confirmDeactivate(name) {
    if (confirm(`Are you sure you want to deactivate ${name}? Their meal counts will pause, but historical ledger will remain archived.`)) {
      showToast(`${name} deactivated successfully.`);
      const row = Array.from(document.querySelectorAll('.member-row')).find(r => r.dataset.name === name);
      if (row) {
        row.dataset.status = 'inactive';
        row.classList.add('opacity-60');
        const dot = row.querySelector('[title="Active"]');
        if (dot) { dot.className = 'inline-block w-2 h-2 rounded-[0.75rem] bg-text-secondary/40'; dot.title = 'Inactive'; }
        filterMembers();
      }
    }
  }

  function handleMemberSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const textInputs = form.querySelectorAll('input[type=text]');
    const name = (textInputs[0] && textInputs[0].value || '').trim();
    const phone = ((form.querySelector('input[type=tel]') || {}).value || '').trim();
    const bedSel = form.querySelector('select');
    const deposit = ((form.querySelector('input[type=number]') || {}).value || '').trim();
    if (!name || !phone || !bedSel || !bedSel.value || !deposit) {
      showToast('Please fill in every field marked with *.');
      const firstEmpty = [textInputs[0], form.querySelector('input[type=tel]'), bedSel, form.querySelector('input[type=number]')].find(el => el && !el.value.trim());
      if (firstEmpty) firstEmpty.focus();
      return;
    }
    if (!/^\+?\d{11,14}$/.test(phone.replace(/[\s-]/g, ''))) { showToast('Enter a valid 11-digit mobile number.'); return; }
    const bedText = bedSel.options[bedSel.selectedIndex].text.replace(/\s*\(.*\)/, '');
    const roomNo = (bedText.match(/\d+/) || [''])[0];
    const template = document.querySelector('.member-row');
    if (template) {
      const row = template.cloneNode(true);
      row.dataset.name = name; row.dataset.phone = phone.replace(/\D/g, ''); row.dataset.room = roomNo; row.dataset.status = 'active';
      const initials = name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
      const tds = row.querySelectorAll('td');
      tds[0].querySelector('div > div').textContent = initials;
      tds[0].querySelector('.truncate').textContent = name;
      const roleTag = tds[0].querySelector('.uppercase'); if (roleTag) { roleTag.textContent = 'New'; roleTag.className = 'inline-flex items-center text-[10px] uppercase font-bold text-text-secondary tracking-wide'; }
      tds[1].textContent = bedText;
      tds[2].textContent = phone;
      tds[3].textContent = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      tds[4].textContent = '0.0';
      tds[5].innerHTML = '<span class="inline-flex items-center px-2 py-0.5 rounded-[0.75rem] text-label-sm font-semibold bg-surface-emerald-subtle text-secondary">+৳' + Number(deposit).toLocaleString('en-US', { minimumFractionDigits: 2 }) + ' Refund</span>';
      row.querySelectorAll('button').forEach(b => {
        const oc = b.getAttribute('onclick') || '';
        const safe = name.replace(/'/g, '');
        if (oc.startsWith('viewMemberLedger')) b.setAttribute('onclick', "viewMemberLedger('" + safe + "', '+৳" + deposit + "', 0)");
        if (oc.startsWith('editMemberModal')) b.setAttribute('onclick', "editMemberModal('" + safe + "', '" + bedText + "')");
        if (oc.startsWith('confirmDeactivate')) b.setAttribute('onclick', "confirmDeactivate('" + safe + "')");
      });
      template.parentNode.insertBefore(row, template);
    }
    form.reset();
    showToast(name + " successfully enrolled into Flat 4B!");
    setTimeout(() => {
      switchTab('directory');
    }, 700);
  }

  function showToast(msg) {
    const toast = document.getElementById('toast-feedback');
    const toastText = document.getElementById('toast-text');
    toastText.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  }
