const form = document.getElementById('contactForm');
const successBox = document.getElementById('formSuccess');

if (form) {
  function validate() {
    let valid = true;

    const name = document.getElementById('name');
    const nameErr = document.getElementById('nameError');
    if (!name.value.trim()) {
      name.classList.add('error');
      nameErr.classList.add('show');
      valid = false;
    } else {
      name.classList.remove('error');
      nameErr.classList.remove('show');
    }

    const email = document.getElementById('email');
    const emailErr = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      email.classList.add('error');
      emailErr.classList.add('show');
      valid = false;
    } else {
      email.classList.remove('error');
      emailErr.classList.remove('show');
    }

    const msg = document.getElementById('message');
    const msgErr = document.getElementById('messageError');
    if (!msg.value.trim()) {
      msg.classList.add('error');
      msgErr.classList.add('show');
      valid = false;
    } else {
      msg.classList.remove('error');
      msgErr.classList.remove('show');
    }

    return valid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const btn = form.querySelector('button[type=submit]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        form.style.display = 'none';
        successBox.classList.add('show');
      } else {
        btn.textContent = 'Send Message →';
        btn.disabled = false;
        alert('Something went wrong. Please try again or email directly.');
      }
    } catch {
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      alert('Network error. Please try again.');
    }
  });
}