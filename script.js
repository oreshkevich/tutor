// ИНИЦИАЛИЗАЦИЯ EmailJS
// ВСТАВЬ СВОИ ДАННЫЕ ИЗ EmailJS:
const EMAILJS_PUBLIC_KEY = '6NcNI4V84nXoFTdRg';
const EMAILJS_SERVICE_ID = 'service_4t5wg1e';
const EMAILJS_TEMPLATE_ID = 'template_vh6hm6a';

if (window.emailjs) {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

// БУРГЕР-МЕНЮ
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// ПЛАВНЫЙ СКРОЛЛ ПО ЯКОРЯМ
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({top, behavior: 'smooth'});
      menu.classList.remove('open');
    }
  });
});

// ОТПРАВКА ФОРМЫ ЧЕРЕЗ EmailJS
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  statusEl.textContent = 'Отправка...';
  statusEl.style.color = '#c29dff';

  if (!window.emailjs) {
    statusEl.textContent = 'Ошибка: EmailJS не загружен.';
    statusEl.style.color = '#ff6b81';
    return;
  }

  emailjs
    .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
    .then(() => {
      statusEl.textContent =
        'Заявка отправлена! Я свяжусь с вами в ближайшее время.';
      statusEl.style.color = '#7cf29c';
      form.reset();
    })
    .catch(() => {
      statusEl.textContent =
        'Произошла ошибка при отправке. Попробуйте еще раз.';
      statusEl.style.color = '#ff6b81';
    });
});
