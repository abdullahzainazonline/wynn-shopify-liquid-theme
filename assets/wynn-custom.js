/* ================================================================
   WYNN GALLERY — Luxury Interactions & Animation Engine
   Maroon × Gold × Cream  |  Bangladesh Fine Jewelry
   ================================================================ */
(function () {
  'use strict';

  // ── Brand palette ────────────────────────────────────────────
  const GOLD   = '#C9A84C';
  const GOLD2  = '#E8C96A';
  const MAROON = '#7B1630';
  const CREAM  = '#F7F2EA';
  const SPARKS = [GOLD, GOLD2, '#FFD700', CREAM, '#fff', MAROON];

  // ── 1. PAGE LOAD OVERLAY ─────────────────────────────────────
  function initLoader() {
    const loader = document.getElementById('wynn-loader');
    if (!loader) return;

    const hide = () => loader.classList.add('wynn-loaded');

    if (document.readyState === 'complete') {
      setTimeout(hide, 700);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 700));
    }
    setTimeout(hide, 3500); // failsafe
  }

  // ── 2. SCROLL REVEAL ─────────────────────────────────────────
  function initReveal() {
    const sel = '.wynn-reveal, .wynn-reveal-left, .wynn-reveal-right, .wynn-reveal-scale';
    const els = document.querySelectorAll(sel);
    if (!els.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('wynn-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    els.forEach(el => io.observe(el));
  }

  // ── 3. AUTO-APPLY REVEAL CLASSES ─────────────────────────────
  function applyReveal() {
    // Section headers get the underline animation
    document.querySelectorAll('.section-header').forEach(el => {
      el.classList.add('wynn-reveal');
    });

    // Multicolumn — staggered children
    document.querySelectorAll('.multicolumn-list').forEach(list => {
      list.classList.add('wynn-stagger');
      list.querySelectorAll('.multicolumn-list__item').forEach(item => {
        item.classList.add('wynn-reveal');
      });
    });

    // Product grid stagger
    document.querySelectorAll('.product-grid').forEach(grid => {
      grid.classList.add('wynn-stagger');
    });
    document.querySelectorAll('.card-wrapper').forEach(el => {
      el.classList.add('wynn-reveal');
    });

    // Collection cards
    document.querySelectorAll('.collection-list').forEach(list => {
      list.classList.add('wynn-stagger');
    });
    document.querySelectorAll('.card-collection').forEach(el => {
      el.classList.add('wynn-reveal');
    });

    // Rich text blocks
    document.querySelectorAll('.rich-text__blocks').forEach(el => {
      el.classList.add('wynn-reveal');
    });

    // Image-with-text split reveal
    document.querySelectorAll('.image-with-text__media-item').forEach(el => {
      el.classList.add('wynn-reveal-left');
    });
    document.querySelectorAll('.image-with-text__content').forEach(el => {
      el.classList.add('wynn-reveal-right');
    });

    // Multirow alternate directions
    document.querySelectorAll('.multirow__inner').forEach((el, i) => {
      el.classList.add(i % 2 === 0 ? 'wynn-reveal-left' : 'wynn-reveal-right');
    });

    // Newsletter
    document.querySelectorAll('.email-signup-banner__content').forEach(el => {
      el.classList.add('wynn-reveal-scale');
    });
  }

  // ── 4. HERO GOLD FLOATING PARTICLES ──────────────────────────
  function initHeroParticles() {
    document.querySelectorAll('.banner, .slideshow').forEach(banner => {
      const container = document.createElement('div');
      container.className = 'wynn-particles';
      banner.style.position = 'relative';
      banner.appendChild(container);

      for (let i = 0; i < 20; i++) {
        const p    = document.createElement('div');
        p.className = 'wynn-particle';
        const size = Math.random() * 5 + 2;
        const dur  = Math.random() * 12 + 8;
        const del  = Math.random() * 12;

        p.style.cssText = `
          left: ${Math.random() * 100}%;
          width: ${size}px;
          height: ${size}px;
          animation-duration: ${dur}s;
          animation-delay: ${del}s;
          background: ${Math.random() > 0.4 ? GOLD : GOLD2};
          box-shadow: 0 0 ${size * 2}px rgba(201,168,76,0.55);
        `;
        container.appendChild(p);
      }
    });
  }

  // ── 5. BUTTON SPARKLE BURST ON CLICK ─────────────────────────
  function initSparkles() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.button, .quick-add__submit, .newsletter-form__button');
      if (!btn) return;
      burst(e.clientX, e.clientY);
    });
  }

  function burst(x, y) {
    const count = 12;
    for (let i = 0; i < count; i++) {
      const el    = document.createElement('div');
      el.className = 'wynn-spark';
      const size  = Math.random() * 8 + 3;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const dist  = Math.random() * 80 + 30;
      const tx    = Math.cos(angle) * dist;
      const ty    = Math.sin(angle) * dist;
      const color = SPARKS[Math.floor(Math.random() * SPARKS.length)];

      el.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        box-shadow: 0 0 ${size + 2}px ${color};
      `;

      el.animate(
        [
          { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 1 },
          { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`, opacity: 0 }
        ],
        { duration: 500 + Math.random() * 400, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)', fill: 'forwards' }
      );

      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  }

  // ── 6. 3D CARD TILT (desktop only) ───────────────────────────
  function initTilt() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ('ontouchstart' in window) return;

    document.querySelectorAll('.card-wrapper').forEach(card => {
      card.style.transformStyle = 'preserve-3d';
      card.style.perspective    = '800px';

      card.addEventListener('mousemove', e => {
        const r   = card.getBoundingClientRect();
        const rx  = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -5;
        const ry  = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  5;
        card.style.transform  = `translateY(-10px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
        card.style.transition = 'transform 0.07s ease';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform  = '';
        card.style.transition = 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)';
      });
    });
  }

  // ── 7. HEADER SCROLL SHADOW ───────────────────────────────────
  function initHeaderScroll() {
    const header = document.querySelector('.header-wrapper');
    if (!header) return;

    const update = () => {
      header.classList.toggle('wynn-scrolled', window.scrollY > 55);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ── 8. GOLD CURSOR TRAIL ─────────────────────────────────────
  function initCursorTrail() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ('ontouchstart' in window) return;

    const COUNT = 7;
    const dots  = [];

    for (let i = 0; i < COUNT; i++) {
      const d   = document.createElement('div');
      d.className = 'wynn-cursor-dot';
      const s   = 5 - i * 0.55;
      const a   = 0.85 - i * 0.1;
      d.style.cssText = `
        width: ${s}px;
        height: ${s}px;
        background: rgba(201,168,76,${a});
        box-shadow: 0 0 ${s * 2}px rgba(201,168,76,0.35);
      `;
      document.body.appendChild(d);
      dots.push({ el: d, x: -200, y: -200 });
    }

    let mx = -200, my = -200;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    (function loop() {
      dots.forEach((dot, i) => {
        const src = i === 0 ? { x: mx, y: my } : dots[i - 1];
        dot.x += (src.x - dot.x) * 0.35;
        dot.y += (src.y - dot.y) * 0.35;
        dot.el.style.left = dot.x + 'px';
        dot.el.style.top  = dot.y + 'px';
      });
      requestAnimationFrame(loop);
    })();
  }

  // ── 9. SMOOTH IMAGE FADE-IN ───────────────────────────────────
  function initImgFade() {
    document.querySelectorAll('.card__media img, .banner__media img').forEach(img => {
      img.classList.add('wynn-img-fade');
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('wynn-img-loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('wynn-img-loaded'));
      }
    });
  }

  // ── 10. MARQUEE TICKER ────────────────────────────────────────
  function initMarquee() {
    const el = document.getElementById('wynn-marquee');
    if (!el) return;

    const rawText = el.dataset.text || el.textContent.trim();
    const REPEAT  = 5;

    el.innerHTML = '';
    el.style.overflow = 'hidden';

    const track = document.createElement('div');
    track.id = 'wynn-marquee-track';
    track.style.cssText = 'display:flex; width:max-content; will-change:transform;';

    for (let i = 0; i < REPEAT; i++) {
      const span = document.createElement('span');
      span.innerHTML = rawText;
      span.style.cssText = 'padding-right: 4rem; white-space: nowrap; display:inline-block;';
      track.appendChild(span);
    }

    el.appendChild(track);

    // Inject keyframe
    if (!document.getElementById('wynn-marquee-kf')) {
      const s = document.createElement('style');
      s.id = 'wynn-marquee-kf';
      s.textContent = `
        @keyframes wynn-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-${100 / REPEAT}%); }
        }
        #wynn-marquee-track { animation: wynn-scroll 30s linear infinite; }
        #wynn-marquee:hover #wynn-marquee-track { animation-play-state: paused; }
      `;
      document.head.appendChild(s);
    }
  }

  // ── 11. COLLAGE HOVER ELEVATION ───────────────────────────────
  function initCollageHover() {
    document.querySelectorAll('.collage-card').forEach(card => {
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
      card.addEventListener('mouseenter', () => {
        card.style.transform  = 'scale(1.03)';
        card.style.boxShadow  = '0 20px 50px rgba(0,0,0,0.25)';
        card.style.zIndex     = '2';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform  = '';
        card.style.boxShadow  = '';
        card.style.zIndex     = '';
      });
    });
  }

  // ── 12. SLIDESHOW PROGRESS BAR ────────────────────────────────
  function initSlideshowProgress() {
    const slideshows = document.querySelectorAll('.slideshow');
    slideshows.forEach(sw => {
      const bar = document.createElement('div');
      bar.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, ${MAROON}, ${GOLD});
        z-index: 10;
        animation: wynn-slide-progress 5s linear infinite;
        pointer-events: none;
      `;
      sw.style.position = 'relative';
      sw.appendChild(bar);

      if (!document.getElementById('wynn-progress-kf')) {
        const s = document.createElement('style');
        s.id = 'wynn-progress-kf';
        s.textContent = `
          @keyframes wynn-slide-progress {
            from { width: 0%; }
            to   { width: 100%; }
          }
        `;
        document.head.appendChild(s);
      }
    });
  }

  // ── INIT ALL ──────────────────────────────────────────────────
  function init() {
    applyReveal();
    initReveal();
    initLoader();
    initHeroParticles();
    initSparkles();
    initTilt();
    initHeaderScroll();
    initCursorTrail();
    initImgFade();
    initMarquee();
    initCollageHover();
    initSlideshowProgress();
  }

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', init)
    : init();

})();
