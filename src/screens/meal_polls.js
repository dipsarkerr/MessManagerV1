
    (function initMealPollInteractions() {
      // 1. Collapsible Room Breakdown
      const toggleBreakdownBtn = document.getElementById('toggleBreakdownBtn');
      const roomBreakdownView = document.getElementById('roomBreakdownView');
      const breakdownChevron = document.getElementById('breakdownChevron');

      if (toggleBreakdownBtn && roomBreakdownView) {
        toggleBreakdownBtn.addEventListener('click', () => {
          const isHidden = roomBreakdownView.classList.contains('hidden');
          if (isHidden) {
            roomBreakdownView.classList.remove('hidden');
            roomBreakdownView.classList.add('flex');
            breakdownChevron.style.transform = 'rotate(180deg)';
          } else {
            roomBreakdownView.classList.add('hidden');
            roomBreakdownView.classList.remove('flex');
            breakdownChevron.style.transform = 'rotate(0deg)';
          }
        });
      }

      // 2. Modal open / close handlers
      const openModalBtn = document.getElementById('openModalBtn');
      const closeModalBtn = document.getElementById('closeModalBtn');
      const cancelModalBtn = document.getElementById('cancelModalBtn');
      const pollModal = document.getElementById('pollModal');

      const toggleModal = (show) => {
        if (!pollModal) return;
        if (show) {
          pollModal.classList.remove('hidden');
        } else {
          pollModal.classList.add('hidden');
        }
      };

      if (openModalBtn) openModalBtn.addEventListener('click', () => toggleModal(true));
      if (closeModalBtn) closeModalBtn.addEventListener('click', () => toggleModal(false));
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', () => toggleModal(false));

      // Close modal on click outside content
      if (pollModal) {
        pollModal.addEventListener('click', (e) => {
          if (e.target === pollModal) toggleModal(false);
        });
      }

      // 3. Option Builder Add Row
      const addOptionBtn = document.getElementById('addOptionBtn');
      const optionsBuilderContainer = document.getElementById('optionsBuilderContainer');

      if (addOptionBtn && optionsBuilderContainer) {
        addOptionBtn.addEventListener('click', () => {
          const currentCount = optionsBuilderContainer.children.length;
          if (currentCount >= 5) {
            alert('A maximum of 5 meal options is supported to maintain clear voting consensus.');
            return;
          }
          const nextIndex = currentCount + 1;
          const newRow = document.createElement('div');
          newRow.className = 'flex items-center gap-2';
          newRow.innerHTML = `
            <span class="font-label-sm text-label-sm text-text-secondary w-6 text-center">#${nextIndex}</span>
            <input type="text" placeholder="e.g. Fish Curry with Basmati" class="flex-1 bg-surface-card text-text-primary px-space-md py-1.5 rounded-lg text-body-md font-body-md shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary">
            <div class="relative w-28 shrink-0">
              <input type="text" placeholder="120" class="w-full bg-surface-card text-text-primary px-space-md py-1.5 pl-6 rounded-lg text-body-md font-body-md shadow-xs text-right focus:outline-hidden focus:ring-1 focus:ring-primary">
              <span class="absolute left-2.5 top-1.5 text-text-secondary text-body-sm font-semibold">৳</span>
            </div>
            <button type="button" class="p-1.5 text-text-secondary hover:text-status-danger transition-colors delete-opt-btn">
              <span class="material-symbols-outlined text-[18px]">delete</span>
            </button>
          `;
          optionsBuilderContainer.appendChild(newRow);

          // hook delete
          newRow.querySelector('.delete-opt-btn').addEventListener('click', () => {
            newRow.remove();
          });
        });
      }

      // Attach delete to initial rows
      document.querySelectorAll('#optionsBuilderContainer button').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const row = e.currentTarget.closest('.flex.items-center.gap-2');
          if (row && optionsBuilderContainer.children.length > 2) {
            row.remove();
          } else {
            alert('At least two options are required for a valid poll.');
          }
        });
      });

      // 4. Tab switching logic
      const tabs = document.querySelectorAll('.tab-btn');
      const activeContainer = document.getElementById('pollsActiveContainer');
      const closedContainer = document.getElementById('pollsClosedContainer');

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => {
            t.classList.remove('bg-surface-card', 'text-text-primary', 'shadow-xs');
            t.classList.add('text-text-secondary');
          });
          tab.classList.add('bg-surface-card', 'text-text-primary', 'shadow-xs');
          tab.classList.remove('text-text-secondary');

          const mode = tab.getAttribute('data-tab');
          if (mode === 'active') {
            if (activeContainer) activeContainer.classList.remove('hidden');
            if (closedContainer) closedContainer.classList.remove('hidden');
          } else if (mode === 'closed') {
            if (activeContainer) activeContainer.classList.add('hidden');
            if (closedContainer) closedContainer.classList.remove('hidden');
          } else if (mode === 'upcoming') {
            // Demo filter
            if (activeContainer) activeContainer.classList.remove('hidden');
            if (closedContainer) closedContainer.classList.add('hidden');
          }
        });
      });

      // 5. Form submission simulation
      const form = document.getElementById('newPollForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          toggleModal(false);
        });
      }
    })();
  