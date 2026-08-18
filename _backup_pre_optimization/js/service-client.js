// Client-side interactions for static service pages

(function() {
  // Apply brand configuration from js/config.js
  applyConfig();

  function applyConfig() {
    const C = window.SITE_CONFIG;
    if (!C) return;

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
    if (C.social) {
      Object.entries(C.social).forEach(([platform, url]) => {
        document.querySelectorAll(`[data-config="social-${platform}"]`).forEach(el => {
          el.href = url;
        });
      });
    }
  }

  // Navbar scroll
  const navbar = document.getElementById('sp-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // Mobile menu
  const hamburger = document.getElementById('sp-hamburger');
  const megaMenu = document.getElementById('sp-mega-menu');
  if (hamburger && megaMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = hamburger.classList.contains('active');
      if (isActive) {
        hamburger.classList.remove('active');
        megaMenu.classList.remove('active');
      } else {
        hamburger.classList.add('active');
        megaMenu.classList.add('active');
      }
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !megaMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        megaMenu.classList.remove('active');
      }
    });
  }

  // Hide loader (if still present)
  const loader = document.getElementById('sp-loading');
  if (loader) {
    setTimeout(() => { loader.style.opacity = '0'; setTimeout(() => loader.remove(), 400); }, 200);
  }

  // Scroll reveal (Intersection Observer)
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  setTimeout(() => {
    document.querySelectorAll('.sp-reveal').forEach(el => observer.observe(el));
  }, 300);

  // GSAP hero entrance
  setTimeout(() => {
    if (typeof gsap !== 'undefined') {
      gsap.from('.sp-hero-title', { y: 40, opacity: 0, duration: .9, ease: 'power3.out', delay: .2 });
      gsap.from('.sp-hero-tagline', { y: 30, opacity: 0, duration: .8, ease: 'power3.out', delay: .4 });
      gsap.from('.sp-hero-desc', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', delay: .5 });
      gsap.from('.sp-hero-actions', { y: 20, opacity: 0, duration: .7, ease: 'power3.out', delay: .6 });
      gsap.from('.sp-hero-stats', { y: 16, opacity: 0, duration: .7, ease: 'power3.out', delay: .7 });
    }
  }, 100);

  // Lenis smooth scroll
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      lerp: 0.1, // Snappy scrolling
      wheelMultiplier: 1.2,
      smoothWheel: true
    });
    
    function raf(time) { 
      lenis.raf(time); 
      requestAnimationFrame(raf); 
    }
    
    requestAnimationFrame(raf);
    
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }
  }
})();

// FAQ toggle (global)
function spToggleFaq(btn) {
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  document.querySelectorAll('.sp-faq-q').forEach(b => {
    b.setAttribute('aria-expanded', 'false');
    const ans = document.getElementById(b.getAttribute('aria-controls'));
    if (ans) ans.style.maxHeight = '0';
  });
  if (!expanded) {
    btn.setAttribute('aria-expanded', 'true');
    const ans = document.getElementById(btn.getAttribute('aria-controls'));
    if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
  }
}
