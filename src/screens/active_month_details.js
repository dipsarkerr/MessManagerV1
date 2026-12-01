
  // Tab Bar Switching Interaction
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.className = 'tab-btn px-4 py-2 rounded-lg font-label-md text-label-md hover:bg-surface-subtle text-text-secondary flex items-center gap-2 transition-all';
      });
      this.className = 'tab-btn px-4 py-2 rounded-lg font-label-md text-label-md bg-surface-mint-subtle text-primary font-bold flex items-center gap-2 transition-all';
    });
  });

  // Client-side quick filter for Member Table
  function filterHisabTable() {
    const input = document.getElementById('member-search').value.toLowerCase();
    const rows = document.querySelectorAll('#table-body tr');
    
    rows.forEach(row => {
      const text = row.innerText.toLowerCase();
      if (text.includes(input)) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  // Simulated PDF Download Trigger
  function triggerPdfDownload() {
    const modal = document.getElementById('pdf-modal');
    alert('Generating encrypted PDF for Greenwood Hall Flat 4B (October 2024)... \nDownload starting.');
    modal.classList.add('hidden');
  }
