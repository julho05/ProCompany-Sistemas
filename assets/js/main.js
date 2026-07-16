/* ProCompany Sistemas — interações */
(function () {
  'use strict';

  const header = document.querySelector('.header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu mobile */
  const toggle = document.querySelector('.nav-toggle');
  const backdrop = document.querySelector('.nav-backdrop');
  const closeNav = () => document.body.classList.remove('nav-open');
  if (toggle) {
    toggle.addEventListener('click', () => document.body.classList.toggle('nav-open'));
  }
  if (backdrop) backdrop.addEventListener('click', closeNav);
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', closeNav));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* Contagem animada de números */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1400; const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target % 1 === 0 ? Math.round(target * eased) : (target * eased).toFixed(1);
          el.textContent = val + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => co.observe(el));
  }

  /* Ano no rodapé */
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  /* Formulário -> WhatsApp */
  const form = document.querySelector('form[data-wa]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const nome = (d.get('nome') || '').toString().trim();
      const empresa = (d.get('empresa') || '').toString().trim();
      const msg = (d.get('mensagem') || '').toString().trim();
      const assunto = (d.get('assunto') || '').toString().trim();
      let text = `Olá! Meu nome é ${nome}.`;
      if (empresa) text += ` Sou da empresa ${empresa}.`;
      if (assunto) text += ` Assunto: ${assunto}.`;
      if (msg) text += ` ${msg}`;
      const url = 'https://wa.me/5579998383133?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
      form.reset();
    });
  }
})();
