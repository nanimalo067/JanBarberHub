document.documentElement.classList.add('js');

const gsap = window.gsap;
const ScrollToPlugin = window.ScrollToPlugin;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canAnimate = Boolean(gsap && !reduceMotion);

if (gsap && ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);

const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const menuPanel = document.querySelector('[data-menu-panel]');
const bookingDialog = document.querySelector('[data-booking-dialog]');
const toast = document.querySelector('[data-toast]');
const backToTop = document.querySelector('[data-back-to-top]');
const scrollProgress = document.querySelector('[data-scroll-progress]');
let menuTimeline;

const setMenu = (isOpen) => {
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
  header?.classList.toggle('is-light', isOpen);

  if (!menuPanel) return;

  if (!canAnimate) {
    menuPanel.hidden = !isOpen;
    menuPanel.classList.toggle('is-open', isOpen);
    return;
  }

  menuTimeline?.kill();
  const links = menuPanel.querySelectorAll('.menu-panel__links a');
  const footer = menuPanel.querySelector('.menu-panel__footer');

  if (isOpen) {
    menuPanel.hidden = false;
    menuPanel.classList.add('is-open');
    gsap.set(menuPanel, { autoAlpha: 0, yPercent: -100 });
    gsap.set(links, { autoAlpha: 0, x: -28 });
    if (footer) gsap.set(footer, { autoAlpha: 0, y: 18 });

    menuTimeline = gsap.timeline();
    menuTimeline
      .to(menuPanel, { autoAlpha: 1, yPercent: 0, duration: 0.72, ease: 'expo.out' })
      .to(links, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.075, ease: 'power3.out' }, '-=0.34')
      .to(footer, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power3.out' }, '-=0.22');
    return;
  }

  menuTimeline = gsap.timeline({
    onComplete: () => {
      menuPanel.hidden = true;
      menuPanel.classList.remove('is-open');
    },
  });
  menuTimeline
    .to(links, { autoAlpha: 0, x: -18, duration: 0.22, stagger: 0.035, ease: 'power2.in' })
    .to(menuPanel, { autoAlpha: 0, yPercent: -100, duration: 0.44, ease: 'power3.in' }, '-=0.08');
};

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

const scrollToTarget = (target, hash) => {
  const headerOffset = header?.offsetHeight || 0;
  const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);

  if (canAnimate && ScrollToPlugin) {
    gsap.to(window, {
      duration: 1.15,
      scrollTo: { y: targetY, autoKill: true },
      ease: 'power3.inOut',
      overwrite: 'auto',
      onComplete: () => history.replaceState(null, '', hash),
    });
  } else {
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', hash);
  }
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    scrollToTarget(target, hash);
  });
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
  if (!document.body.classList.contains('menu-open')) {
    header.classList.toggle('is-light', Boolean(section?.classList.contains('section-paper') || section?.classList.contains('section-sand')));
  }
};

const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  if (canAnimate) gsap.set(scrollProgress, { scaleX: progress });
  else scrollProgress.style.transform = `scaleX(${progress})`;
};

let backButtonVisible = false;
const updateBackToTop = () => {
  if (!backToTop) return;
  const shouldShow = window.scrollY > Math.max(480, window.innerHeight * 0.55);
  if (shouldShow === backButtonVisible) return;
  backButtonVisible = shouldShow;

  if (canAnimate) {
    gsap.to(backToTop, {
      autoAlpha: shouldShow ? 1 : 0,
      y: shouldShow ? 0 : 14,
      scale: shouldShow ? 1 : 0.9,
      duration: 0.32,
      ease: shouldShow ? 'back.out(1.7)' : 'power2.in',
      overwrite: true,
    });
  } else {
    backToTop.style.opacity = shouldShow ? '1' : '0';
    backToTop.style.visibility = shouldShow ? 'visible' : 'hidden';
    backToTop.style.transform = shouldShow ? 'none' : 'translateY(14px) scale(.9)';
  }
};

updateHeader();
updateScrollProgress();
updateBackToTop();
window.addEventListener('scroll', () => {
  updateHeader();
  updateScrollProgress();
  updateBackToTop();
}, { passive: true });
window.addEventListener('resize', updateScrollProgress, { passive: true });

backToTop?.addEventListener('click', () => {
  if (canAnimate && ScrollToPlugin) {
    gsap.to(window, { duration: 1.1, scrollTo: { y: 0 }, ease: 'power3.inOut', overwrite: 'auto' });
  } else {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
});

const openBooking = () => {
  if (typeof bookingDialog?.showModal !== 'function') return;
  bookingDialog.showModal();
  if (canAnimate) {
    gsap.fromTo(bookingDialog,
      { autoAlpha: 0, y: 24, scale: 0.98 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: 'expo.out', clearProps: 'transform,opacity,visibility' },
    );
  }
};
const closeBooking = () => bookingDialog?.close();
document.querySelectorAll('[data-open-booking]').forEach((button) => button.addEventListener('click', openBooking));
document.querySelector('[data-close-booking]')?.addEventListener('click', closeBooking);
bookingDialog?.addEventListener('click', (event) => {
  if (event.target === bookingDialog) closeBooking();
});

const markVisible = (element) => {
  element.classList.add('is-visible');
  if (!canAnimate) return;
  const delay = element.classList.contains('reveal--delay-2') ? 0.22 : element.classList.contains('reveal--delay-1') ? 0.12 : 0;
  gsap.fromTo(element,
    { autoAlpha: 0, y: 24, filter: 'blur(7px)' },
    { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.82, delay, ease: 'expo.out', clearProps: 'transform,opacity,filter,visibility' },
  );

  const textTargets = element.querySelectorAll('[data-reveal-text], h3, .footer-link, .service-detail > summary');
  if (textTargets.length) {
    gsap.fromTo(textTargets,
      { autoAlpha: 0, y: 18, filter: 'blur(5px)' },
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.62, delay: delay + 0.14, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity,filter,visibility' },
    );
  }
};

const heroElements = document.querySelectorAll('.hero .reveal');
if (canAnimate) {
  heroElements.forEach((element) => element.classList.add('is-visible'));
  const heroCopy = document.querySelector('.hero__copy');
  const heroAside = document.querySelector('.hero__aside');
  const titleLines = document.querySelectorAll('.hero-title-line');
  const startHeroFloat = () => {
    gsap.to(titleLines, { y: -2, rotation: 0.12, duration: 3.8, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.24 });
    gsap.to('.hero-note', { y: -4, duration: 4.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.to('.hero-scroll i', { scaleY: 0.55, transformOrigin: 'top center', duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  };
  const heroTimeline = gsap.timeline({ defaults: { ease: 'expo.out' } });
  heroTimeline
    .fromTo('.site-nav > *', { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.58, stagger: 0.07 }, 0)
    .fromTo(heroCopy, { autoAlpha: 0, y: 34, filter: 'blur(10px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9, clearProps: 'transform,opacity,filter,visibility' }, 0.18)
    .fromTo('.hero__copy .eyebrow', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.44, clearProps: 'transform,opacity,visibility' }, 0.46)
    .fromTo(titleLines, { autoAlpha: 0, y: 58, filter: 'blur(12px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.72, stagger: 0.1, clearProps: 'transform,opacity,filter,visibility' }, 0.38)
    .fromTo('.hero__lede', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' }, 0.86)
    .fromTo('.hero__actions > *', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.48, stagger: 0.08, clearProps: 'transform,opacity,visibility' }, 1.02)
    .fromTo(heroAside, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.62, clearProps: 'transform,opacity,visibility' }, 0.72)
    .call(startHeroFloat);
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}

const revealElements = document.querySelectorAll('.reveal:not(.hero .reveal)');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      markVisible(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach(markVisible);
}

if (canAnimate) {
  const marqueeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const tween = entry.target._marqueeTween;
      if (!tween) return;
      if (document.hidden || !entry.isIntersecting) tween.pause();
      else tween.resume();
    });
  }, { rootMargin: '120px 0px' });

  document.querySelectorAll('.signal-strip__track, .pill-marquee__track').forEach((track) => {
    track.style.animation = 'none';
    track._marqueeTween = gsap.to(track, { xPercent: -50, duration: track.classList.contains('pill-marquee__track') ? 28 : 24, ease: 'none', repeat: -1, paused: true });
    marqueeObserver.observe(track);
  });

  document.addEventListener('visibilitychange', () => {
    document.querySelectorAll('.signal-strip__track, .pill-marquee__track').forEach((track) => {
      if (document.hidden) track._marqueeTween?.pause();
      else if (track.getBoundingClientRect().bottom > 0 && track.getBoundingClientRect().top < window.innerHeight) track._marqueeTween?.resume();
    });
  });
}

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
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.hidden = false;
        if (canAnimate) {
          gsap.fromTo(card, { autoAlpha: 0, y: 14, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity,visibility' });
        }
      } else if (canAnimate) {
        gsap.to(card, { autoAlpha: 0, y: 10, scale: 0.98, duration: 0.22, ease: 'power2.in', onComplete: () => { card.hidden = true; } });
      } else {
        card.hidden = true;
      }
    });
  });
});

document.querySelectorAll('.menu-panel__links a').forEach((link) => {
  link.addEventListener('mouseenter', () => {
    if (canAnimate) gsap.to(link, { x: 10, duration: 0.32, ease: 'power3.out' });
  });
  link.addEventListener('mouseleave', () => {
    if (canAnimate) gsap.to(link, { x: 0, duration: 0.42, ease: 'power3.out' });
  });
});

document.querySelectorAll('.service-detail').forEach((detail) => {
  const summary = detail.querySelector('summary');
  const copy = detail.querySelector('p');
  if (!summary || !copy) return;

  summary.addEventListener('click', (event) => {
    if (!canAnimate) return;
    event.preventDefault();
    detail._motion?.kill();

    if (detail.open) {
      detail._motion = gsap.to(copy, {
        height: 0,
        opacity: 0,
        y: -8,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          detail.open = false;
          gsap.set(copy, { clearProps: 'height,opacity,transform' });
        },
      });
      return;
    }

    detail.open = true;
    detail._motion = gsap.fromTo(copy,
      { height: 0, opacity: 0, y: -8 },
      { height: 'auto', opacity: 1, y: 0, duration: 0.42, ease: 'power3.out', clearProps: 'height,opacity,transform' },
    );
  });
});

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  if (canAnimate) {
    gsap.fromTo(toast, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power3.out' });
    gsap.to(toast, { autoAlpha: 0, y: 16, duration: 0.28, delay: 2.4, ease: 'power2.in', onComplete: () => toast.classList.remove('is-visible') });
  } else {
    window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }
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
