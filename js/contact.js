/* ==========================================================================
   FASHIONAURA - CONTACT FORM & GOOGLE SHEETS INTEGRATION
   Client-Side Validation, Fetch Webhook Submission, Loading & Success Modals
   ========================================================================== */

// --------------------------------------------------------------------------
// IMPORTANT: REPLACE THIS URL WITH YOUR DEPLOYED GOOGLE APPS SCRIPT WEB APP URL
// Example: "https://script.google.com/macros/s/AKfycbx.../exec"
// --------------------------------------------------------------------------
const GOOGLE_APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzgDEKIV88uX1pvC3DH118imfDflD0BwzHmUj5V229enzdDbHCQVtXZ7wx9cyLphQhA/exec";

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const resetBtn = document.getElementById('reset-btn');
  const btnText = submitBtn?.querySelector('.btn-text');
  const btnSpinner = submitBtn?.querySelector('.btn-spinner');

  let isSubmitting = false;

  // Validation Rules
  const rules = {
    name: (val) => val.trim().length >= 2 || "Name must be at least 2 characters",
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) || "Please enter a valid email address",
    mobile: (val) => /^[0-9+\s\-]{10,15}$/.test(val.trim()) || "Please enter a valid mobile number (min 10 digits)",
    address: (val) => val.trim().length >= 5 || "Address must be at least 5 characters",
    message: (val) => val.trim().length >= 10 || "Message must be at least 10 characters"
  };

  // Real-time Field Validation Clear
  const fields = ['name', 'email', 'mobile', 'address', 'message'];
  fields.forEach(fieldId => {
    const input = document.getElementById(fieldId);
    input?.addEventListener('input', () => {
      const group = input.closest('.form-group');
      group?.classList.remove('has-error');
    });
  });

  // Form Submission
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    let isValid = true;

    // Validate All Fields
    fields.forEach(fieldId => {
      const input = document.getElementById(fieldId);
      const group = input.closest('.form-group');
      const errorEl = group?.querySelector('.form-error');

      const validationResult = rules[fieldId](input.value);
      if (validationResult !== true) {
        isValid = false;
        group?.classList.add('has-error');
        if (errorEl) errorEl.textContent = validationResult;
      } else {
        group?.classList.remove('has-error');
      }
    });

    if (!isValid) {
      showToast('Please fix the errors in the form before submitting.', 'error');
      return;
    }

    // Lock Submit State
    isSubmitting = true;
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnSpinner.style.display = 'inline-block';

    // Prepare Payload
    const formData = {
      timestamp: new Date().toISOString(),
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      mobile: document.getElementById('mobile').value.trim(),
      address: document.getElementById('address').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    try {
      let responseSuccess = false;

      // If user has configured Google Apps Script Web App URL
      if (GOOGLE_APP_SCRIPT_URL && GOOGLE_APP_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
        const response = await fetch(GOOGLE_APP_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // Apps Script CORS handling
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        responseSuccess = true;
      } else {
        // Fallback simulation mode for instant preview before Apps Script setup
        await new Promise(resolve => setTimeout(resolve, 1500));
        responseSuccess = true;
      }

      if (responseSuccess) {
        // Show Success Modal Popup
        openSuccessModal(formData.name);
        contactForm.reset();
        showToast('Message sent successfully!', 'success');
      } else {
        throw new Error("Failed to send message.");
      }

    } catch (err) {
      console.error("Submission Error:", err);
      showToast('Connection error. Please check your setup or try again.', 'error');
    } finally {
      // Unlock Submit State
      isSubmitting = false;
      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnSpinner.style.display = 'none';
    }
  });

  // Reset Button Handler
  resetBtn?.addEventListener('click', () => {
    fields.forEach(fieldId => {
      const input = document.getElementById(fieldId);
      const group = input.closest('.form-group');
      group?.classList.remove('has-error');
    });
    showToast('Form reset cleanly.', 'info');
  });
});

// Modal Logic
function openSuccessModal(name) {
  let modal = document.getElementById('contact-success-modal');
  if (!modal) return;
  const nameSpan = modal.querySelector('.user-name-span');
  if (nameSpan) nameSpan.textContent = name;
  modal.classList.add('active');
}

function closeSuccessModal() {
  let modal = document.getElementById('contact-success-modal');
  if (modal) modal.classList.remove('active');
}
