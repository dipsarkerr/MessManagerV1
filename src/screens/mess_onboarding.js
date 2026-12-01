
  // Simple auto-advance between the stylized 6-digit code inputs
  const inputs = document.querySelectorAll('#otp-container input');
  inputs.forEach((input, index) => {
    input.addEventListener('keyup', (e) => {
      if (e.key >= '0' && e.key <= 'z' && input.value.length === 1) {
        if (index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      } else if (e.key === 'Backspace' && input.value.length === 0) {
        if (index > 0) {
          inputs[index - 1].focus();
        }
      }
    });
  });
