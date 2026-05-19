/* ============================================================
   AGRO FORTE · FUTURO SUSTENTÁVEL
   script.js
   ============================================================ */

'use strict';

/* ── Navegação: scroll effect + menu mobile ─────────────────── */
const Nav = (() => {
  const nav    = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }

  function onToggle() {
    const open = toggle.classList.toggle('open');
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  function closeMenu() {
    toggle.classList.remove('open');
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function init() {
    window.addEventListener('scroll', onScroll, { passive: true });
    toggle.addEventListener('click', onToggle);

    /* Fecha menu ao clicar em um link */
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  return { init };
})();

/* ── Animações de entrada via IntersectionObserver ──────────── */
const FadeIn = (() => {
  const targets = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* Atraso escalonado para grupos de elementos */
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Number(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  function init() {
    targets.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ── Contadores animados nos dados ──────────────────────────── */
const Counters = (() => {
  const counters = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.count);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* easeOutExpo */
      const ease     = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value    = target * ease;

      el.textContent = prefix + (Number.isInteger(target)
        ? Math.round(value)
        : value.toFixed(1)) + suffix;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function init() {
    counters.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ── Formulário de inscrição ────────────────────────────────── */
const Form = (() => {
  const form  = document.querySelector('.cta__form');
  const input = form?.querySelector('input[type="email"]');
  const btn   = form?.querySelector('.btn-primary');

  const MESSAGES = {
    success: '✓ Inscrição realizada! Bem-vindo(a) ao movimento.',
    error:   '✗ E-mail inválido. Tente novamente.',
    empty:   '✗ Por favor, insira seu e-mail.',
  };

  function showFeedback(type) {
    const existing = form.querySelector('.form-feedback');
    if (existing) existing.remove();

    const msg = document.createElement('p');
    msg.className = 'form-feedback';
    msg.textContent = MESSAGES[type];
    msg.style.cssText = `
      font-size: 0.85rem;
      margin-top: 0.6rem;
      color: ${type === 'success' ? 'var(--verde-claro)' : '#c0392b'};
      font-weight: 500;
    `;
    form.after(msg);

    if (type === 'success') {
      input.value = '';
      setTimeout(() => msg.remove(), 4000);
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function onSubmit(e) {
    e.preventDefault();
    const email = input.value.trim();

    if (!email)               { showFeedback('empty');   return; }
    if (!isValidEmail(email)) { showFeedback('error');   return; }

    btn.textContent = 'Enviando…';
    btn.style.pointerEvents = 'none';

    /* Simula envio — substitua por sua API real */
    setTimeout(() => {
      showFeedback('success');
      btn.textContent = 'Inscrever';
      btn.style.pointerEvents = '';
    }, 1000);
  }

  function init() {
    if (!form) return;
    btn.addEventListener('click', onSubmit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') onSubmit(e); });
  }

  return { init };
})();

/* ── Smooth scroll para âncoras (fallback para Safari antigo) ── */
const SmoothScroll = (() => {
  function init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  return { init };
})();

/* ── Inicialização ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Nav.init();
  FadeIn.init();
  Counters.init();
  Form.init();
  SmoothScroll.init();
});
