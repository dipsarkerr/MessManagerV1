
  function togglePasswordVisibility() {
    const pinInput = document.getElementById('pin-input');
    const toggleIcon = document.getElementById('toggle-icon');
    if (pinInput.type === 'password') {
      pinInput.type = 'text';
      toggleIcon.textContent = 'visibility_off';
    } else {
      pinInput.type = 'password';
      toggleIcon.textContent = 'visibility';
    }
  }

  function simulateGoogleAuth() {
    const originalText = event.currentTarget.innerHTML;
    event.currentTarget.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-text-primary inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Connecting Google...</span>
    `;
    setTimeout(() => {
      toast("Signed in with Google (demo). Opening your mess dashboard…");
      navigate('/');
    }, 900);
  }

  function simulateEmailAuth() {
    const btn = document.getElementById('submit-btn');
    const form = btn.form;
    const fields = form ? Array.from(form.querySelectorAll('input:not([type=checkbox])')) : [];
    const empty = fields.find(f => !f.value.trim());
    if (empty) { toast('Please fill in every field before signing in.', 'error'); empty.focus(); return; }
    const id = document.getElementById('identity-input').value.trim();
    const okId = id.includes('@') ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id) : /^\+?\d{11,14}$/.test(id.replace(/[\s-]/g, ''));
    if (!okId) { toast('Enter a valid email or an 11-digit phone number.', 'error'); document.getElementById('identity-input').focus(); return; }
    if (document.getElementById('pin-input').value.length < 4) { toast('Your password or PIN must be at least 4 characters.', 'error'); document.getElementById('pin-input').focus(); return; }
    btn.disabled = true;
    btn.innerHTML = `
      <svg class="animate-spin h-4 w-4 text-on-primary inline-block mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Verifying Mess Ledger...</span>
    `;
    setTimeout(() => {
      toast("Authentication Successful. Welcome back to the Dining Ledger!");
      btn.disabled = false;
      navigate('/');
      btn.innerHTML = `
        <span>Sign In to Mess</span>
        <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
      `;
    }, 1000);
  }
