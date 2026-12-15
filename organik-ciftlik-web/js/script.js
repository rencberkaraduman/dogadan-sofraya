// Mobil navigasyon, yıl bilgisi ve iletişim formu doğrulaması
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.year').forEach((item) => {
    item.textContent = new Date().getFullYear();
  });

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '✕' : '☰';
    });
  }

  const form = document.querySelector('#contactForm');
  if (!form) return;

  const fields = {
    name: document.querySelector('#name'),
    email: document.querySelector('#email'),
    topic: document.querySelector('#topic'),
    message: document.querySelector('#message'),
    consent: document.querySelector('#consent')
  };

  const showError = (id, message) => {
    document.querySelector(`#${id}Error`).textContent = message;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    Object.keys(fields).forEach((key) => showError(key, ''));

    if (fields.name.value.trim().length < 3) {
      showError('name', 'Lütfen en az 3 karakter girin.');
      valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(fields.email.value.trim())) {
      showError('email', 'Geçerli bir e-posta adresi girin.');
      valid = false;
    }
    if (!fields.topic.value) {
      showError('topic', 'Lütfen bir konu seçin.');
      valid = false;
    }
    if (fields.message.value.trim().length < 10) {
      showError('message', 'Mesajınız en az 10 karakter olmalıdır.');
      valid = false;
    }
    if (!fields.consent.checked) {
      showError('consent', 'Devam etmek için onay kutusunu işaretleyin.');
      valid = false;
    }

    const status = document.querySelector('#formStatus');
    if (valid) {
      status.textContent = 'Form kontrolü başarılı! Bu demo form gerçek e-posta göndermez.';
      form.reset();
    } else {
      status.textContent = 'Lütfen işaretlenen alanları kontrol edin.';
    }
  });
});
