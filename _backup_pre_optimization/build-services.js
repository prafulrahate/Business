const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const basePath = __dirname;
const outDir = path.join(basePath, 'services');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Load services data
const dataPath = path.join(basePath, 'js', 'services-data.js');
const dataScript = fs.readFileSync(dataPath, 'utf8');
// Evaluate the script to get SERVICES_DATA in scope
let SERVICES_DATA;
global.window = {};
eval(dataScript.replace('const SERVICES_DATA', 'SERVICES_DATA'));

// 2. Load service.html template
const templatePath = path.join(basePath, 'service-template.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

// The logic inside service.html generates the HTML. We'll extract the exact functions 
// so we don't have to rewrite the template literal.
// We can use JSDOM just to parse the HTML and manipulate the document structure.

for (const slug in SERVICES_DATA) {
  const service = SERVICES_DATA[slug];
  console.log(`Generating ${slug}.html...`);

  const dom = new JSDOM(templateHtml);
  const document = dom.window.document;

  // ── 6. Update meta tags ──────────────────────────────────
  document.title = service.metaTitle || `${service.title} | Praful Rahate`;
  document.getElementById('sp-meta-title').textContent = document.title;
  document.getElementById('sp-meta-desc').setAttribute('content', service.metaDesc || '');
  document.getElementById('sp-og-title').setAttribute('content', document.title);
  document.getElementById('sp-og-desc').setAttribute('content', service.metaDesc || '');

  // ── 7. Build HTML helpers ────────────────────────────────
  const icon = v => `<svg width="${v}" height="${v}" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">`;

  function benefitsHTML() {
    return (service.benefits || []).map((b, i) => `
      <div class="sp-benefit-card sp-reveal sp-reveal-delay-${i % 4}">
        <span class="sp-benefit-icon">${b.icon}</span>
        <h3 class="sp-benefit-title">${b.title}</h3>
        <p class="sp-benefit-desc">${b.desc}</p>
      </div>`).join('');
  }

  function processHTML() {
    return (service.process || []).map(p => `
      <div class="sp-process-step sp-reveal">
        <div class="sp-step-num-wrap">${p.step}</div>
        <div class="sp-step-content">
          <h3 class="sp-step-title">${p.title}</h3>
          <p class="sp-step-desc">${p.desc}</p>
        </div>
      </div>`).join('');
  }

  function techHTML() {
    return (service.technologies || []).map(t => `
      <span class="sp-tech-pill">${t}</span>`).join('');
  }

  function faqHTML() {
    return (service.faqs || []).map((f, i) => `
      <div class="sp-faq-item">
        <button class="sp-faq-q" aria-expanded="false" id="sp-faq-btn-${i}"
          aria-controls="sp-faq-ans-${i}" onclick="spToggleFaq(this)">
          ${f.q}
          <span class="sp-faq-icon" aria-hidden="true">
            ${icon(14)}<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </span>
        </button>
        <div class="sp-faq-answer" id="sp-faq-ans-${i}" role="region" aria-labelledby="sp-faq-btn-${i}">
          <div class="sp-faq-answer-inner">${f.a}</div>
        </div>
      </div>`).join('');
  }

  function relatedHTML() {
    const rels = (service.related || []).slice(0, 4);
    return rels.map(slug => {
      const s = SERVICES_DATA[slug];
      if (!s) return '';
      return `
        <a class="sp-related-card sp-reveal" href="service.html?slug=${s.slug}">
          <span class="sp-related-icon">${s.icon}</span>
          <div class="sp-related-title">${s.title}</div>
          <div class="sp-related-cat">${s.category}</div>
          <div class="sp-related-arrow">
            Learn more
            ${icon(12)}<path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </a>`;
    }).join('');
  }

  // ── 8. Render full page ──────────────────────────────────
  const html = `

    <!-- ─── HERO ─────────────────────────────────────────── -->
    <section class="sp-hero" aria-label="${service.title} — Hero">
      <div class="sp-hero-bg" aria-hidden="true"></div>
      <div class="sp-hero-mesh" aria-hidden="true"></div>

      <div class="sp-hero-content">
        <div class="sp-container">

          <!-- Breadcrumb -->
          <nav class="sp-breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            ${icon(10)}<polyline points="9 18 15 12 9 6"/></svg}
            <a href="index.html#services">Services</a>
            ${icon(10)}<polyline points="9 18 15 12 9 6"/></svg}
            <a href="service.html?slug=${service.slug}"
              aria-current="page">${service.title}</a>
          </nav>

          <!-- Category pill -->
          <span class="sp-hero-eyebrow">
            ${service.icon} ${service.category}
          </span>

          <!-- Headline -->
          <h1 class="sp-hero-title">${service.title}</h1>
          <p class="sp-hero-tagline" style="
            font-family:'Syne',sans-serif; font-size:clamp(1.1rem,2vw,1.4rem);
            font-weight:600; color:var(--accent-2); margin-bottom:16px; line-height:1.4;">
            ${service.tagline}
          </p>
          <p class="sp-hero-desc">${service.heroDesc}</p>

          <!-- CTAs -->
          <div class="sp-hero-actions">
            <a href="index.html#contact" class="sp-btn-primary">
              ${icon(16)}<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
              Get a Free Quote
            </a>
            <a href="https://wa.me/91XXXXXXXXXX" class="sp-btn-outline" target="_blank" rel="noopener">
              ${icon(16)}<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 2.157h-.004a9.87 9.87 0 0 0-5.031 1.378l-.361.214-3.741-.982.998 3.648-.235.374A9.86 9.86 0 0 0 2.167 12c.001 5.45 4.436 9.884 9.888 9.884 2.64 0 5.122-1.03 6.988-2.898a9.825 9.825 0 0 0 2.893-6.994c-.003-5.45-4.437-9.884-9.885-9.884"/></svg>
              Chat on WhatsApp
            </a>
          </div>

          <!-- Mini stats -->
          <div class="sp-hero-stats">
            <div class="sp-hero-stat-item">
              <div class="sp-hero-stat-val">5+</div>
              <div class="sp-hero-stat-label">Years Experience</div>
            </div>
            <div class="sp-hero-stat-item">
              <div class="sp-hero-stat-val">200+</div>
              <div class="sp-hero-stat-label">Projects Delivered</div>
            </div>
            <div class="sp-hero-stat-item">
              <div class="sp-hero-stat-val">100+</div>
              <div class="sp-hero-stat-label">Happy Clients</div>
            </div>
            <div class="sp-hero-stat-item">
              <div class="sp-hero-stat-val">Mumbai</div>
              <div class="sp-hero-stat-label">Based. Serving India &amp; Beyond</div>
            </div>
          </div>

        </div><!-- /sp-container -->
      </div><!-- /sp-hero-content -->
    </section>

    <!-- ─── BENEFITS ──────────────────────────────────────── -->
    <section class="sp-section" aria-label="Why you need ${service.title}">
      <div class="sp-container">
        <div class="sp-section-header">
          <span class="sp-eyebrow">Why It Matters</span>
          <h2 class="sp-heading">Why You Need ${service.title}</h2>
        </div>
        <div class="sp-benefits-grid">
          ${benefitsHTML()}
        </div>
      </div>
    </section>

    <!-- ─── PROCESS ───────────────────────────────────────── -->
    <section class="sp-section sp-section--alt" aria-label="Our process">
      <div class="sp-container">
        <div class="sp-section-header">
          <span class="sp-eyebrow">How We Work</span>
          <h2 class="sp-heading">The Process</h2>
          <p class="sp-body">
            A clear, transparent process so you always know where your project stands — 
            and what comes next.
          </p>
        </div>
        <div class="sp-process">
          ${processHTML()}
        </div>
      </div>
    </section>

    <!-- ─── WHY PRAFUL ────────────────────────────────────── -->
    <section class="sp-section" aria-label="Why choose Praful Rahate">
      <div class="sp-container">
        <div class="sp-why-grid">
          <div>
            <span class="sp-eyebrow">Why Choose Me</span>
            <h2 class="sp-heading">15 Years of Getting It Right</h2>
            <div class="sp-why-points" style="margin-top:32px;">
              <div class="sp-why-point sp-reveal">
                <div class="sp-why-point-icon">🎯</div>
                <div class="sp-why-point-text">
                  <h4>Direct Access — No Middlemen</h4>
                  <p>You work with me, the person doing the work. No account managers. No briefings lost in translation. Faster decisions, better outcomes.</p>
                </div>
              </div>
              <div class="sp-why-point sp-reveal">
                <div class="sp-why-point-icon">💼</div>
                <div class="sp-why-point-text">
                  <h4>Outcome-First Approach</h4>
                  <p>I ask about your business goals before I ask about your design preferences. The deliverable follows the outcome — not the other way around.</p>
                </div>
              </div>
              <div class="sp-why-point sp-reveal">
                <div class="sp-why-point-icon">🤝</div>
                <div class="sp-why-point-text">
                  <h4>Honest, Fixed-Price Quotes</h4>
                  <p>You get a detailed quote before any work begins. No surprise invoices, no scope creep without discussion. Transparent from day one.</p>
                </div>
              </div>
              <div class="sp-why-point sp-reveal">
                <div class="sp-why-point-icon">🔧</div>
                <div class="sp-why-point-text">
                  <h4>30-Day Post-Launch Support</h4>
                  <p>Every project includes 30 days of post-launch bug fixes and minor adjustments at no extra charge. You're not on your own after go-live.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Stats visual -->
          <div class="sp-why-visual sp-reveal">
            <div class="sp-stat-block">
              <div class="sp-stat-block-val">5+</div>
              <div class="sp-stat-block-label">Years of experience across 7 service areas</div>
            </div>
            <div class="sp-stat-block">
              <div class="sp-stat-block-val">200+</div>
              <div class="sp-stat-block-label">Projects delivered across India & internationally</div>
            </div>
            <div class="sp-stat-block">
              <div class="sp-stat-block-val">100%</div>
              <div class="sp-stat-block-label">Fixed-price projects — no surprise invoices ever</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── TECHNOLOGIES ──────────────────────────────────── -->
    <section class="sp-section sp-section--alt" aria-label="Technologies used">
      <div class="sp-container">
        <div class="sp-section-header">
          <span class="sp-eyebrow">Tools &amp; Stack</span>
          <h2 class="sp-heading">Technologies We Use for ${service.title}</h2>
        </div>
        <div class="sp-tech-grid">
          ${techHTML()}
        </div>
      </div>
    </section>

    <!-- ─── FAQ ───────────────────────────────────────────── -->
    ${service.faqs && service.faqs.length ? `
    <section class="sp-section" aria-label="FAQ">
      <div class="sp-container">
        <div class="sp-section-header">
          <span class="sp-eyebrow">FAQ</span>
          <h2 class="sp-heading">Common Questions</h2>
        </div>
        <div class="sp-faq-list" role="list">
          ${faqHTML()}
        </div>
      </div>
    </section>` : ''}

    <!-- ─── RELATED SERVICES ──────────────────────────────── -->
    ${service.related && service.related.length ? `
    <section class="sp-section sp-section--alt" aria-label="Related services">
      <div class="sp-container">
        <div class="sp-section-header">
          <span class="sp-eyebrow">Explore More</span>
          <h2 class="sp-heading">Related Services</h2>
        </div>
        <div class="sp-related-grid">
          ${relatedHTML()}
        </div>
      </div>
    </section>` : ''}

    <!-- ─── CTA ───────────────────────────────────────────── -->
    <section class="sp-cta-section" aria-label="Contact CTA">
      <div class="sp-container">
        <span class="sp-cta-eyebrow">Ready to Start?</span>
        <h2 class="sp-cta-heading">
          Let's Build Something<br>
          <span style="background:linear-gradient(135deg,var(--accent),var(--accent-2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
            That Works
          </span>
        </h2>
        <p class="sp-cta-sub">
          Tell us about your project. We'll get back to you within 24 hours 
          with honest advice on the best approach.
        </p>
        <div class="sp-cta-actions">
          <a href="index.html#contact" class="sp-btn-primary">
            ${icon(16)}<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
            Schedule a Free Call
          </a>
          <a href="mailto:hello@prafulrahate.com" class="sp-btn-outline">
            ${icon(16)}<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            hello@prafulrahate.com
          </a>
        </div>
      </div>
    </section>

    <!-- ─── FOOTER ────────────────────────────────────────── -->
    <footer id="footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand column -->
          <div>
            <div class="footer-brand-name">
              <span
                style="
                  width: 8px;
                  height: 8px;
                  border-radius: 50%;
                  background: var(--accent);
                  display: inline-block;
                "
              ></span>
              <span>Praful Rahate</span>
            </div>
            <p class="footer-tagline">
              Independent consultant specialising in websites, apps, branding,
              digital marketing, and business software solutions. Based in
              Mumbai, working globally.
            </p>
            <div class="footer-social">
              <a
                href="#"
                aria-label="LinkedIn"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                  />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="GitHub"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
                  />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </div>
          </div>

          <!-- Quick links -->
          <div>
            <div class="footer-col-title">Services</div>
            <nav class="footer-links" aria-label="Footer service links">
              <a href="../index.html#services">Website Development</a>
              <a href="../index.html#services">UI/UX Design</a>
              <a href="../index.html#services">Branding</a>
              <a href="../index.html#services">Digital Marketing</a>
              <a href="../index.html#services">App Development</a>
              <a href="../index.html#services">Business Solutions</a>
              <a href="../index.html#services">SEO</a>
            </nav>
          </div>

          <!-- Site links -->
          <div>
            <div class="footer-col-title">Navigate</div>
            <nav class="footer-links" aria-label="Footer navigation">
              <a href="../index.html#hero">Home</a>
              <a href="../about.html">About Us</a>
              <a href="../index.html#work">Work</a>
              <a href="../index.html#industries">Industries</a>
              <a href="../index.html#tech">Tech Stack</a>
              <a href="../index.html#faq">FAQ</a>
              <a href="../index.html#contact">Contact</a>
            </nav>
          </div>

          <!-- Contact -->
          <div>
            <div class="footer-col-title">Get in Touch</div>
            <div class="footer-contact-item">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Mumbai, Maharashtra, India
            </div>
            <div class="footer-contact-item">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2
              2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6
              l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                />
              </svg>
              <a href="tel:+91XXXXXXXXXX">+91-XXXXXXXXXX</a>
            </div>
            <div class="footer-contact-item">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <a href="mailto:hello@prafulrahate.com">hello@prafulrahate.com</a>
            </div>
          </div>
        </div>
        <!-- /footer-grid -->

        <div class="footer-bottom">
          <p class="footer-copy">&copy; 2026 Praful Rahate. All rights reserved.</p>
          <p class="footer-made">Made with ♥ in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  `;

  document.getElementById('sp-main').innerHTML = html;

  // Remove the old generator script entirely to prevent it running on the client
  // It's the one containing "SERVICE PAGE RENDERER"
  const scripts = Array.from(document.querySelectorAll('script'));
  scripts.forEach(s => {
    if (s.textContent && s.textContent.includes('SERVICE PAGE RENDERER')) {
      s.remove();
    }
  });

  // Inject config and client-side interactivity scripts
  const configScript = dom.window.document.createElement('script');
  configScript.src = '../js/config.js';
  dom.window.document.body.appendChild(configScript);

  const clientScript = dom.window.document.createElement('script');
  clientScript.src = '../js/service-client.js';
  dom.window.document.body.appendChild(clientScript);

  // Also remove sp-loading
  const loader = document.getElementById('sp-loading');
  if (loader) loader.remove();

  // Fix assets paths for css/ and js/ to point to ../css/ and ../js/
  document.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
    if (l.getAttribute('href').startsWith('css/')) {
      l.setAttribute('href', '../' + l.getAttribute('href'));
    }
  });
  document.querySelectorAll('script[src]').forEach(s => {
    if (s.getAttribute('src').startsWith('js/')) {
      s.setAttribute('src', '../' + s.getAttribute('src'));
    }
  });
  // Update menu links
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href.startsWith('index.html')) {
      a.setAttribute('href', '../' + href);
    } else if (href === 'about.html' || href.startsWith('about.html')) {
      a.setAttribute('href', '../' + href);
    } else if (href.startsWith('service.html?slug=')) {
      const s = href.replace('service.html?slug=', '');
      a.setAttribute('href', s + '.html');
    }
  });

  // Also update the index.html link in the top logo
  const logoLink = document.querySelector('.sp-nav-logo');
  if (logoLink) logoLink.setAttribute('href', '../index.html');

  // We need to write the file
  fs.writeFileSync(path.join(outDir, `${slug}.html`), dom.serialize());
}

console.log('All services built successfully!');
