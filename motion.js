(() => {
  'use strict';

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const hoverCapable = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Confetti / sparkle engine ---------- */
  const COLORS = ['#2563eb', '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = 0;

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.className = 'motion-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  function burst(x, y, count = 40, opts = {}) {
    ensureCanvas();
    const colors = opts.colors || COLORS;
    const power = opts.power || 9;
    for (let i = 0; i < count; i++) {
      const angle = opts.up
        ? -Math.PI * (0.15 + Math.random() * 0.7)
        : Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * power;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        max: 60 + Math.random() * 45,
        round: Math.random() < 0.3
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.life < p.max);
    particles.forEach((p) => {
      p.life++;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      const alpha = Math.max(0, 1 - Math.max(0, p.life - p.max * 0.6) / (p.max * 0.4));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    });
    if (particles.length) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function celebrate(x, y) {
    burst(x, y, 70, { power: 11, up: true });
    setTimeout(() => burst(x - 60, y, 30, { power: 8, up: true }), 120);
    setTimeout(() => burst(x + 60, y, 30, { power: 8, up: true }), 220);
  }

  window.SendScopeMotion = { burst, celebrate };

  function accentColors() {
    const cs = getComputedStyle(document.documentElement);
    const accent = (cs.getPropertyValue('--accent') || cs.getPropertyValue('--primary') || '#2563eb').trim();
    return [accent, '#7c3aed', '#06b6d4', '#f59e0b'];
  }

  /* ---------- Background layers ---------- */
  function mountBackground() {
    const hero = document.querySelector('.hero-section');
    const layer = document.createElement('div');
    layer.className = hero ? 'motion-bg' : 'motion-bg motion-bg-fixed';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = '<span class="motion-blob b1"></span><span class="motion-blob b2"></span><span class="motion-blob b3"></span>' +
      (hero ? '<span class="motion-cursor"></span>' : '');

    if (hero) {
      hero.insertBefore(layer, hero.firstChild);
      if (hoverCapable) {
        let pending = false;
        hero.addEventListener('mousemove', (e) => {
          if (pending) return;
          pending = true;
          requestAnimationFrame(() => {
            const r = hero.getBoundingClientRect();
            layer.style.setProperty('--hx', `${e.clientX - r.left}px`);
            layer.style.setProperty('--hy', `${e.clientY - r.top}px`);
            pending = false;
          });
        });
      }
    } else {
      document.body.appendChild(layer);
    }
  }

  /* ---------- Scroll progress ---------- */
  function mountScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let pending = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      pending = false;
    };
    window.addEventListener('scroll', () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- Scroll reveal ---------- */
  const REVEAL_SELECTORS = [
    '.section-head',
    '.feature-copy',
    '.showcase-stage',
    '.approval-seal-stage',
    '.compare-card',
    '.step-card',
    '.showcase-card',
    '.price-card',
    '.faq-item',
    '.cta-banner',
    '.footer-inner'
  ];

  let revealObserver = null;

  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const passedAbove = entry.boundingClientRect.top < 0;
        if (entry.isIntersecting || passedAbove) {
          el.classList.add('is-revealed');
          revealObserver.unobserve(el);
          setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.classList.remove('is-revealed');
            el.style.removeProperty('--reveal-delay');
          }, 1100);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -2% 0px' });
    scanReveal();
  }

  function scanReveal() {
    if (!revealObserver) return;
    REVEAL_SELECTORS.forEach((sel) => {
      const nodes = $$(sel).filter((el) => !el.hasAttribute('data-reveal-init'));
      nodes.forEach((el, idx) => {
        el.setAttribute('data-reveal-init', '1');
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--reveal-delay', `${Math.min(idx % 6, 5) * 55}ms`);
        revealObserver.observe(el);
      });
    });
  }

  function watchDynamicLists() {
    ['templatesShowcase', 'faqList'].forEach((id) => {
      const node = document.getElementById(id);
      if (!node) return;
      new MutationObserver(() => scanReveal()).observe(node, { childList: true });
    });
  }

  /* ---------- Pointer effects (spotlight, tilt, magnetic) ---------- */
  function initPointerEffects() {
    if (!hoverCapable) return;

    let spotPending = false;
    document.addEventListener('mousemove', (e) => {
      if (spotPending) return;
      spotPending = true;
      requestAnimationFrame(() => {
        const card = e.target.closest ? e.target.closest('.price-card, .step-card, .compare-card, .showcase-card, .editor-card') : null;
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
        spotPending = false;
      });
    }, { passive: true });

    const tiltEl = document.querySelector('.hero-demo-wrap');
    if (tiltEl) {
      tiltEl.addEventListener('mousemove', (e) => {
        const r = tiltEl.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tiltEl.style.transform = `perspective(1100px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
      });
      tiltEl.addEventListener('mouseleave', () => {
        tiltEl.style.transform = '';
      });
    }

    $$('.hero-cta-row .btn, .cta-banner-actions .btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.translate = '';
      });
    });
  }

  /* ---------- Live feedback hooks ---------- */
  function flashOnChange() {
    ['heroDemoTotal', 'docGrandTotal', 'liveTotalPill'].forEach((id) => {
      const node = document.getElementById(id);
      if (!node) return;
      new MutationObserver(() => {
        node.classList.remove('total-flash');
        void node.offsetWidth;
        node.classList.add('total-flash');
      }).observe(node, { childList: true, characterData: true, subtree: true });
    });
  }

  function onBecameVisible(id, cb) {
    const node = document.getElementById(id);
    if (!node) return;
    let wasHidden = node.classList.contains('hidden');
    new MutationObserver(() => {
      const hiddenNow = node.classList.contains('hidden');
      if (wasHidden && !hiddenNow) cb(node);
      wasHidden = hiddenNow;
    }).observe(node, { attributes: true, attributeFilter: ['class'] });
  }

  function initFeedbackHooks() {
    // Sparkle when an optional add-on is being selected (capture = read state before re-render)
    document.addEventListener('click', (e) => {
      const opt = e.target.closest ? e.target.closest('.optional-card, .demo-opt-item') : null;
      if (opt && !opt.classList.contains('selected')) {
        burst(e.clientX, e.clientY, 16, { power: 5, colors: accentColors() });
      }

      const approveHero = e.target.closest ? e.target.closest('#heroDemoApproveBtn') : null;
      if (approveHero) {
        const r = approveHero.getBoundingClientRect();
        celebrate(r.left + r.width / 2, r.top);
      }

      const tourNext = e.target.closest ? e.target.closest('#tourNextBtn') : null;
      const tourCard = document.getElementById('tourCard');
      if (tourNext && tourCard && tourCard.dataset.step === '2') {
        const r = tourNext.getBoundingClientRect();
        celebrate(r.left + r.width / 2, r.top);
      }
    }, true);

    onBecameVisible('approvalConfirmedBox', (node) => {
      const r = node.getBoundingClientRect();
      celebrate(r.left + r.width / 2, Math.min(window.innerHeight - 40, Math.max(120, r.top + 20)));
    });

    onBecameVisible('shareModal', () => {
      celebrate(window.innerWidth / 2, window.innerHeight * 0.32);
    });
  }

  function init() {
    mountBackground();
    mountScrollProgress();
    initReveal();
    watchDynamicLists();
    initPointerEffects();
    flashOnChange();
    initFeedbackHooks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
