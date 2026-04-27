/* ============================================================
   contact.js — Form validation and Formspree submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', handleSubmit);

  /* Real-time field validation */
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => clearError(field));
  });
});

async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;

  if (!validateForm(form)) return;

  const btn      = form.querySelector('[type="submit"]');
  const btnText  = btn.querySelector('.btn-text');
  const btnSpinner = btn.querySelector('.btn-spinner');

  btn.disabled      = true;
  btnText.textContent = 'Sending…';
  if (btnSpinner) btnSpinner.classList.remove('hidden');

  const data = new FormData(form);

  try {
    /* Replace YOUR_FORM_ID with your Formspree form ID */
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method:  'POST',
      body:    data,
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      form.reset();
      showSuccess();
      window.showToast?.('Message sent! We\'ll be in touch soon.', 'success');
    } else {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.error || 'Submission failed');
    }
  } catch (err) {
    window.showToast?.(`Something went wrong: ${err.message}`, 'error');
  } finally {
    btn.disabled        = false;
    btnText.textContent = 'Send Message';
    if (btnSpinner) btnSpinner.classList.add('hidden');
  }
}

function validateForm(form) {
  const fields = form.querySelectorAll('[required]');
  let valid = true;
  fields.forEach(f => { if (!validateField(f)) valid = false; });
  if (!valid) form.querySelector('[required]:invalid, .field-error')?.focus();
  return valid;
}

function validateField(field) {
  const val = field.value.trim();
  let msg   = '';

  if (field.hasAttribute('required') && !val) {
    msg = 'This field is required.';
  } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Please enter a valid email address.';
  } else if (field.type === 'tel' && val && !/^\+?[\d\s\-()]{7,}$/.test(val)) {
    msg = 'Please enter a valid phone number.';
  }

  setError(field, msg);
  return !msg;
}

function setError(field, msg) {
  clearError(field);
  if (!msg) return;
  const err = document.createElement('p');
  err.className = 'field-error text-red-500 text-xs mt-1';
  err.textContent = msg;
  field.classList.add('border-red-400');
  field.parentNode.appendChild(err);
}

function clearError(field) {
  field.classList.remove('border-red-400');
  field.parentNode.querySelector('.field-error')?.remove();
}

function showSuccess() {
  const success = document.getElementById('form-success');
  const formEl  = document.getElementById('contact-form');
  if (success && formEl) {
    formEl.classList.add('hidden');
    success.classList.remove('hidden');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
