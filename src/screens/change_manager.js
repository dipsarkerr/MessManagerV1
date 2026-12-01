
  function executeHandoff() {
    const btn = document.getElementById('confirmTransferBtn');
    btn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> Processing Transfer...';
    btn.disabled = true;
    setTimeout(() => {
      toast('Handover executed successfully! Mahir Faisal is now designated as Chief Mess Manager. Ledger custody synced.');
      document.getElementById('handoverModal').classList.add('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">check_circle</span> Transfer Complete';
      const trigger = Array.from(document.querySelectorAll('button')).find(b => (b.getAttribute('onclick') || '').includes("remove('hidden')"));
      if (trigger) { trigger.disabled = true; trigger.innerHTML = '<span class="material-symbols-outlined text-[18px]">check_circle</span> Transfer Executed'; }
    }, 1200);
  }
