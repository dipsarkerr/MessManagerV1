
  (function() {
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function() {
        const originalContent = saveBtn.innerHTML;
        saveBtn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin">refresh</span><span>Saving...</span>';
        saveBtn.disabled = true;
        setTimeout(function() {
          saveBtn.innerHTML = '<span class="material-symbols-outlined text-[18px]">done_all</span><span>Saved Successfully</span>';
          saveBtn.classList.remove('bg-primary');
          saveBtn.classList.add('bg-secondary');
          setTimeout(function() {
            saveBtn.innerHTML = originalContent;
            saveBtn.classList.remove('bg-secondary');
            saveBtn.classList.add('bg-primary');
            saveBtn.disabled = false;
          }, 2000);
        }, 600);
      });
    }
  })();
