const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const menuPanel = document.querySelector('[data-menu-panel]');
const bookingDialog = document.querySelector('[data-booking-dialog]');
const toast = document.querySelector('[data-toast]');

const setMenu = (isOpen) => {
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
  if (isOpen) {
    menuPanel.hidden = false;
    requestAnimationFrame(() => menuPanel.classList.add('is-open'));
  } else {
    menuPanel.classList.remove('is-open');
    menuPanel.hidden = true;
  }
};

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

document.querySelectorAll('[data-menu-link]').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
    if (bookingDialog?.open) bookingDialog.close();
  }
});

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  const probe = document.elementFromPoint(window.innerWidth / 2, Math.min(140, window.innerHeight - 1));
  const section = probe?.closest('.section-paper, .section-sand, .section-dark');
  header.classList.toggle('is-light', Boolean(section?.classList.contains('section-paper') || section?.classList.contains('section-sand')));
};
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const openBooking = () => {
  if (typeof bookingDialog?.showModal === 'function') bookingDialog.showModal();
};
const closeBooking = () => bookingDialog?.close();
document.querySelectorAll('[data-open-booking]').forEach((button) => button.addEventListener('click', openBooking));
document.querySelector('[data-close-booking]')?.addEventListener('click', closeBooking);
bookingDialog?.addEventListener('click', (event) => {
  if (event.target === bookingDialog) closeBooking();
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const filterButtons = document.querySelectorAll('[data-filter]');
const workCards = document.querySelectorAll('[data-category]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    workCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
};

document.querySelector('[data-copy-phone]')?.addEventListener('click', async () => {
  const phone = '+7 977 266-69-36';
  try {
    await navigator.clipboard.writeText(phone);
    showToast('Телефон скопирован');
  } catch {
    showToast(phone);
  }
});
