
    (function () {
      const yearButtons = document.querySelectorAll('.year-filter-btn');
      yearButtons.forEach(btn => {
        btn.addEventListener('click', function () {
          yearButtons.forEach(b => {
            b.classList.remove('bg-surface-card', 'text-text-primary', 'font-semibold', 'shadow-xs');
            b.classList.add('text-text-secondary');
          });
          this.classList.add('bg-surface-card', 'text-text-primary', 'font-semibold', 'shadow-xs');
          this.classList.remove('text-text-secondary');
        });
      });
    })();
  