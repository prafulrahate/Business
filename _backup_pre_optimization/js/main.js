/**
 * ============================================================
 * PRAFUL RAHATE — Main JS
 * Libraries: Lenis, GSAP + ScrollTrigger, CountUp.js, Swiper.js
 * ============================================================
 */

// Wait for DOM + config
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initLoader();
});

/* ── 0. APPLY CONFIG ─────────────────────────────────────────── */
function applyConfig() {
  const C = window.SITE_CONFIG;
  if (!C) return;

  // Business name in all [data-config="businessName"] elements
  document.querySelectorAll('[data-config="businessName"]').forEach(el => {
    el.textContent = C.businessName;
  });
  document.querySelectorAll('[data-config="tagline"]').forEach(el => {
    el.textContent = C.tagline;
  });
  document.querySelectorAll('[data-config="phone"]').forEach(el => {
    el.textContent = C.phone;
    if (el.tagName === 'A') el.href = 'tel:' + C.phone.replace(/\D/g, '');
  });
  document.querySelectorAll('[data-config="email"]').forEach(el => {
    el.textContent = C.email;
    if (el.tagName === 'A') el.href = 'mailto:' + C.email;
  });
  document.querySelectorAll('[data-config="whatsapp"]').forEach(el => {
    el.href = 'https://wa.me/' + C.whatsapp;
  });
  document.querySelectorAll('[data-config="scheduleCall"]').forEach(el => {
    el.href = C.scheduleCall;
  });
  // Social links
  Object.entries(C.social).forEach(([platform, url]) => {
    document.querySelectorAll(`[data-config="social-${platform}"]`).forEach(el => {
      el.href = url;
    });
  });
}

/* ── 1. PAGE LOADER ──────────────────────────────────────────── */
function initLoader() {
  const loader = document.querySelector('.page-loader');
  if (!loader) { initAll(); return; }

  // Hide loader after 1.6s then start all animations
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(initAll, 500);
  }, 1600);
}

/* ── 2. INIT ALL ─────────────────────────────────────────────── */
function initAll() {
  initLenis();        // smooth scroll (also feeds GSAP ScrollTrigger)
  initNavbar();
  initHeroAnimations();
  initServicesHorizontalScroll();
  initScrollReveal();
  initStats();
  initMarqueeDrag();
  initFAQ();
  initMobileNav();
}

/* ── 3. CUSTOM CURSOR (Removed) ──────────────────────────────── */

/* ── 4. LENIS SMOOTH SCROLL ──────────────────────────────────── */
let lenis;
function initLenis() {
  lenis = new Lenis({
    lerp: 0.1, // Snappy scrolling
    wheelMultiplier: 1.2,
    smoothWheel: true,
    syncTouch: false,
  });

  // Connect Lenis to GSAP's ticker for ScrollTrigger sync
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ── 5. NAVBAR ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // ── Mega-menu toggle ────────────────────────────────────────
  const servicesItem   = document.getElementById('navServicesItem');
  const servicesToggle = document.getElementById('navServicesToggle');
  if (servicesItem && servicesToggle) {
    servicesToggle.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = servicesItem.classList.toggle('open');
      servicesToggle.setAttribute('aria-expanded', isOpen);
    });
    // Close when clicking outside
    document.addEventListener('click', e => {
      if (!servicesItem.contains(e.target)) {
        servicesItem.classList.remove('open');
        servicesToggle.setAttribute('aria-expanded', 'false');
      }
    });
    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        servicesItem.classList.remove('open');
        servicesToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}


/* ── 6. MOBILE NAV ───────────────────────────────────────────── */
function initMobileNav() {
  // Logic is now handled by inline scripts in index.html and service-template.html
}

/* ── 7. HERO ANIMATIONS ──────────────────────────────────────── */
function initHeroAnimations() {
  // ── 7a. SVG Text-Mask reveal (scroll-driven)
  const maskWrap = document.querySelector('.hero-mask-wrap');
  if (maskWrap) {
    // On load: fade in the mask overlay as user begins to scroll into services
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: self => {
        // mask becomes visible as user scrolls out of hero
        const p = self.progress;
        if (p > 0.3) {
          const opacity = (p - 0.3) / 0.4;
          maskWrap.style.opacity = Math.min(opacity, 1);
        } else {
          maskWrap.style.opacity = 0;
        }
      }
    });
  }

  // ── 7b. Hero text entrance (on load)
  const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.8 } });

  tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.6 }, 0.1)
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.6 }, 0.5)
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.6 }, 0.7)
    .to('.hero-scroll-cue', { opacity: 1, duration: 0.5 }, 0.9);

  // 7c. Parallax on hero video as page scrolls
  gsap.to('.hero-video-wrap', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });
  // ── 7d. Word loop on "Ideas"
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initHeroTextLoop);
  } else {
    window.addEventListener('load', initHeroTextLoop);
  }
}

/* ── 7d. HERO TEXT LOOP ──────────────────────────────────────── */
function initHeroTextLoop() {
  const el = document.getElementById('heroTextLoop');
  const wrap = el && el.closest('.hero-text-loop-wrap');
  if (!el || !wrap) return;

  // Words with period included — period animates with the word, no separate floating period
  const words = ['Ideas.', 'Visions.', 'Dreams.', 'Goals.', 'Stories.', 'Plans.'];
  let current = 0;

  // Measure widest word so wrap never changes size → hero layout stays fixed
  const probe = document.createElement('span');
  probe.className = el.className;
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none;';
  wrap.appendChild(probe);
  let maxW = 0;
  words.forEach(w => { probe.textContent = w; maxW = Math.max(maxW, probe.offsetWidth); });
  probe.remove();

  // Apply explicit styles so width works
  wrap.style.width  = (maxW + 15) + 'px'; // +15px buffer to prevent Dreams. from wrapping
  wrap.style.height = el.offsetHeight + 'px';
  el.style.whiteSpace = 'nowrap';
  el.style.display = 'inline-block';

  const DURATION   = 0.45;   // animation in/out duration
  const HOLD       = 2.2;    // how long each word stays visible
  const BLUR_PX    = 8;      // blur amount in px
  const SLIDE_Y    = 32;     // slide distance in px

  function swapWord() {
    const next = (current + 1) % words.length;

    // Build timeline: out → swap text → in
    const tl = gsap.timeline({ onComplete: () => {
      current = next;
      gsap.delayedCall(HOLD, swapWord);
    }});

    // Exit: slide up + blur out
    tl.to(el, {
      y: -SLIDE_Y,
      opacity: 0,
      filter: `blur(${BLUR_PX}px)`,
      duration: DURATION,
      ease: 'power2.in',
    })
    // Swap word + reset position to bottom
    .call(() => {
      el.textContent = words[next];
      gsap.set(el, { y: SLIDE_Y, opacity: 0, filter: `blur(${BLUR_PX}px)` });
    })
    // Enter: slide in from below + unblur
    .to(el, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      clearProps: 'filter',
      duration: DURATION,
      ease: 'power2.out',
    });
  }

  // Start: set initial state visible, then begin loop after hold
  gsap.set(el, { y: 0, opacity: 1, filter: 'blur(0px)' });
  gsap.delayedCall(HOLD, swapWord);
}

/* ── 8. SERVICES HORIZONTAL SCROLL (Desktop) ─────────────────── */
function initServicesHorizontalScroll() {
  const track      = document.querySelector('.services-track');
  const sticky     = document.querySelector('.services-sticky');
  const container  = document.querySelector('.services-scroll-container');
  const dots       = document.querySelectorAll('.services-progress-dot');
  const panels     = document.querySelectorAll('.service-panel');

  if (!track || !sticky || window.innerWidth <= 768) return;

  const panelCount = panels.length;
  const totalWidth = track.scrollWidth;

  const horizontalAnim = gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: () => '+=' + (track.scrollWidth - window.innerWidth),
      scrub: 1,
      pin: sticky,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: self => {
        // Update progress dots
        const panelIndex = Math.round(self.progress * (panelCount - 1));
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === panelIndex);
        });

        // Lazy-load service panel videos as they approach
        panels.forEach((panel, i) => {
          const video = panel.querySelector('video');
          if (!video) return;
          const distFromCenter = Math.abs(i / (panelCount - 1) - self.progress);
          if (distFromCenter < 0.4 && video.getAttribute('data-src')) {
            video.src = video.getAttribute('data-src');
            video.removeAttribute('data-src');
            video.play().catch(() => {});
          }
        });
      }
    }
  });

  // Fade in service panel content as each panel centers
  panels.forEach((panel, i) => {
    const content = panel.querySelector('.service-panel-content');
    if (!content) return;

    // Entrance Animation (Comes in)
    gsap.fromTo(content, 
      { opacity: 0, x: 60 },
      {
        opacity: 1, x: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: panel,
          containerAnimation: horizontalAnim,
          start: 'left 75%',
          end: 'left 25%',
          scrub: 1,
        }
      }
    );

    // Exit Animation (Leaves)
    gsap.to(content, {
      opacity: 0, x: -60,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: panel,
        containerAnimation: horizontalAnim,
        start: 'right 75%',
        end: 'right 25%',
        scrub: 1,
      }
    });
  });
}

/* ── 9. SCROLL REVEAL (sections, cards, grids) ───────────────── */
function initScrollReveal() {
  // Generic reveal-up elements (services mobile cards, stat items, etc.)
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  gsap.utils.toArray('.reveal-fade').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      }
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Staggered grid children (project cards, industry tiles, tech categories, testimonials)
  const staggerGroups = [
    { parent: '.projects-grid',       children: '.project-card',      stagger: 0.12 },
    { parent: '.industries-grid',     children: '.industry-tile',     stagger: 0.08 },
    { parent: '.tech-categories',     children: '.tech-category',     stagger: 0.1  },
    { parent: '.testimonials-track',  children: '.testimonial-card',  stagger: 0.12 },
    { parent: '.services-mobile',     children: '.service-card-mobile', stagger: 0.1 },
    { parent: '.faq-list',            children: '.faq-item',          stagger: 0.06 },
  ];

  staggerGroups.forEach(({ parent, children, stagger }) => {
    const parentEl = document.querySelector(parent);
    if (!parentEl) return;
    const els = parentEl.querySelectorAll(children);
    gsap.from(els, {
      opacity: 0, y: 40,
      duration: 0.6,
      stagger,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: parentEl,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  });

  // Section headings — split lines (eyebrow + h2)
  document.querySelectorAll('.section-reveal-heading').forEach(container => {
    const eyebrow = container.querySelector('.eyebrow');
    const heading = container.querySelector('h2');
    const para    = container.querySelector('p');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });

    if (eyebrow) tl.from(eyebrow, { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out' });
    if (heading) {
      tl.from(heading, {
        opacity: 0, y: 30, duration: 0.6, ease: 'power2.out',
      }, eyebrow ? '-=0.3' : 0);
    }
    if (para) tl.from(para, { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out' }, '-=0.4');
  });

  // Philosophy / accent strip numbers
  gsap.utils.toArray('.philosophy-pillar').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, x: -20,
      duration: 0.5,
      delay: i * 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#biz-philosophy',
        start: 'top 80%',
      }
    });
  });

  // Work section project cards: staggered with slight rotation
  const projectCards = document.querySelectorAll('.project-card');
  gsap.from(projectCards, {
    opacity: 0,
    y: 60,
    rotateX: 5,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#work',
      start: 'top 80%',
    }
  });
}

/* ── 10. STATS COUNTERS ──────────────────────────────────────── */
function initStats() {
  const C = window.SITE_CONFIG;
  if (!C) return;

  const statItems = document.querySelectorAll('.stat-item');
  statItems.forEach((item, i) => {
    const stat      = C.stats[i];
    if (!stat) return;
    const valEl     = item.querySelector('.countup-val');
    const suffixEl  = item.querySelector('.stat-suffix');
    if (!valEl) return;

    valEl.textContent   = '0';
    if (suffixEl) suffixEl.textContent = stat.suffix;

    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        let start = 0;
        const end = stat.value;
        const dur = 2200;
        const startTime = performance.now();

        function easeOutExpo(t) {
          return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        }

        function tick(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / dur, 1);
          const eased = easeOutExpo(progress);
          valEl.textContent = Math.round(eased * end);
          if (progress < 1) requestAnimationFrame(tick);
          else valEl.textContent = end;
        }
        requestAnimationFrame(tick);
      }
    });
  });
}

/* ── 11. MARQUEE DRAG ─────────────────────────────────────────── */
function initMarqueeDrag() {
  document.querySelectorAll('.marquee-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.marquee-track');
    if (!track) return;

    let isDown = false, startX = 0, scrollLeft = 0;

    wrapper.addEventListener('pointerdown', e => {
      isDown = true;
      wrapper.setPointerCapture(e.pointerId);
      startX = e.clientX;
      scrollLeft = parseFloat(track.style.marginLeft) || 0;
      track.style.animationPlayState = 'paused';
      wrapper.style.cursor = 'grabbing';
    });
    wrapper.addEventListener('pointermove', e => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      track.style.marginLeft = (scrollLeft + dx) + 'px';
    });
    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      track.style.animationPlayState = 'running';
      wrapper.style.cursor = 'grab';
    };
    wrapper.addEventListener('pointerup', endDrag);
    wrapper.addEventListener('pointercancel', endDrag);
  });
}

/* ── 12. FAQ ACCORDION ────────────────────────────────────────── */
function initFAQ() {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach(q => {
    q.addEventListener('click', () => {
      const answer  = q.nextElementSibling;
      const isOpen  = q.classList.contains('open');

      // Close all
      questions.forEach(oq => {
        oq.classList.remove('open');
        const oa = oq.nextElementSibling;
        if (oa) oa.style.maxHeight = '0';
      });

      // Open clicked if it was closed
      if (!isOpen) {
        q.classList.add('open');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ── 13. LAZY LOAD VIDEOS IN VIEW ─────────────────────────────── */
function initLazyVideos() {
  const videos = document.querySelectorAll('video[data-src] source[data-src], video[data-src]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.src) {
        el.src = el.dataset.src;
        delete el.dataset.src;
        el.closest('video')?.load();
      }
      io.unobserve(el);
    });
  }, { rootMargin: '200px' });

  document.querySelectorAll('video[data-src]').forEach(v => io.observe(v));
}
