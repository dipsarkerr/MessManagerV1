
    // Tab switching interaction
    const triggers = document.querySelectorAll('.tab-trigger');
    const contents = document.querySelectorAll('.tab-content');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('data-tab-target');
        
        // Reset tabs style
        triggers.forEach(t => {
          t.classList.remove('bg-surface-mint-subtle', 'text-primary', 'font-bold');
          t.classList.add('text-text-secondary');
        });

        // Set active tab style
        trigger.classList.add('bg-surface-mint-subtle', 'text-primary', 'font-bold');
        trigger.classList.remove('text-text-secondary');

        // Hide all contents
        contents.forEach(c => {
          c.classList.add('hidden');
          c.classList.remove('block');
        });

        // Show selected content
        const target = document.getElementById(targetId);
        if (target) {
          target.classList.remove('hidden');
          target.classList.add('block');
        }
      });
    });

    // Save and Reset toast notifications
    const saveBtn = document.getElementById('save-btn');
    const resetBtn = document.getElementById('reset-btn');
    const toast = document.getElementById('status-toast');

    function triggerToast(title, subtitle) {
      if (!toast) return;
      toast.querySelector('.font-headline-sm').textContent = title;
      toast.querySelector('.font-body-sm').textContent = subtitle;
      
      toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
      toast.classList.add('translate-y-0', 'opacity-100');

      setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
        toast.classList.remove('translate-y-0', 'opacity-100');
      }, 3500);
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerToast('Mess Rules Saved', 'All cut-offs and financial formulas updated successfully.');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('settings-form').reset();
        triggerToast('Defaults Restored', 'Timing reset to 10 PM / 8 AM / 4 PM defaults.');
      });
    }
  