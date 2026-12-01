
    function toggleStrategyNotice(strategy) {
      const el = document.getElementById('strategyNotice');
      if (strategy === 'carry') {
        el.className = 'p-space-md rounded-lg bg-surface-mint-subtle text-primary flex items-center gap-space-sm';
        el.innerHTML = '<span class="material-symbols-outlined text-[18px]">info</span><span class="font-body-sm text-body-sm font-medium">Selected: Surplus will credit November accounts directly. 8 members retain credit, 4 members start with negative balance.</span>';
      } else {
        el.className = 'p-space-md rounded-lg bg-surface-subtle text-text-primary flex items-center gap-space-sm';
        el.innerHTML = '<span class="material-symbols-outlined text-[18px]">warning</span><span class="font-body-sm text-body-sm font-medium">Selected: Physical Cash Settlement. Ensure cash box contains ৳ 6,900 to payout surplus members before midnight.</span>';
      }
    }

    function openSimulationModal() {
      document.getElementById('simulationModal').classList.remove('hidden');
    }

    function closeSimulationModal() {
      document.getElementById('simulationModal').classList.add('hidden');
    }

    function openConfirmModal() {
      document.getElementById('confirmModal').classList.remove('hidden');
    }

    function closeConfirmModal() {
      document.getElementById('confirmModal').classList.add('hidden');
    }

    function executeRollover() {
      closeConfirmModal();
      alert('Cycle transition successful! November 2024 ledger created and initialized.');
    }
  