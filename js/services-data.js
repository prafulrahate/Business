/**
 * ============================================================
 * SERVICES DATA — All 26 service pages
 * Architecture: one service.html template, content driven by
 * URL slug:  service.html?slug=ecommerce-website-development
 * ============================================================
 */

const SERVICES_DATA = {

  /* ══════════════════════════════════════════════════════════
     CATEGORY 1 — WEBSITE DEVELOPMENT
  ══════════════════════════════════════════════════════════ */

  "ecommerce-website-development": {
    slug: "ecommerce-website-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Ecommerce Website Development",
    tagline: "Build an online store that sells 24/7",
    heroDesc: "We build ecommerce websites that do more than look good — they convert. From a 10-product catalogue to a 10,000-SKU store, every build is optimised for speed, trust, and checkout completion.",
    icon: "🛒",
    metaTitle: "Ecommerce Website Development | Praful Rahate — Mumbai",
    metaDesc: "Expert ecommerce website development in Mumbai. Shopify, WooCommerce, custom builds. 5+ years experience. Fast, secure, conversion-focused online stores.",
    benefits: [
      { icon: "⚡", title: "Lightning-Fast Load Times", desc: "A 1-second delay costs you 7% in conversions. Every store We build scores 90+ on PageSpeed — your products load before impatience sets in." },
      { icon: "📱", title: "Mobile-First Shopping", desc: "Over 70% of Indian ecommerce traffic is mobile. Your store is designed from the phone up — thumb-friendly, fast on 4G, and pixel-perfect on every screen." },
      { icon: "🔐", title: "Secure & Trustworthy", desc: "SSL, PCI-compliant payment gateways, and trust signals baked in from day one. Customers shop confidently when they feel safe." },
      { icon: "📈", title: "Built to Scale", desc: "Whether you have 10 products today or 10,000 next year, the architecture grows with you. No painful migrations later." },
    ],
    process: [
      { step: "01", title: "Discovery & Scope", desc: "We map your product catalogue, business model, payment needs, and growth goals before a single line of code." },
      { step: "02", title: "Design & UX", desc: "Wireframes and high-fidelity designs focused on reducing friction from browse to checkout. You approve before development starts." },
      { step: "03", title: "Development", desc: "Shopify, WooCommerce, or custom — built to spec with clean code, optimised images, and proper schema markup." },
      { step: "04", title: "Testing & QA", desc: "Every product, cart, checkout flow, payment gateway, and edge case is tested across devices and browsers." },
      { step: "05", title: "Launch & Train", desc: "Go live with zero downtime. We train you to manage products, orders, and discounts yourself — no dependency on our team for daily operations." },
    ],
    technologies: ["Shopify", "WooCommerce", "React.js", "Node.js", "Stripe / Razorpay", "PayU", "MySQL", "Redis", "Cloudflare", "Google Analytics 4"],
    faqs: [
      { q: "Shopify or WooCommerce — which is better for us?", a: "Shopify is faster to launch and lower maintenance. WooCommerce (WordPress) gives more flexibility and lower long-term platform costs. We'll recommend the right one based on your catalogue size, budget, and technical appetite." },
      { q: "Can you migrate my existing store to a new platform?", a: "Yes. We handle full product, order, and customer data migrations with zero data loss. We'll also preserve your existing SEO rankings during migration." },
      { q: "What payment gateways do you integrate?", a: "Razorpay, PayU, Cashfree, Stripe, PayPal — whichever works best for your target customers. All are PCI-compliant." },
      { q: "How long does an ecommerce site take to build?", a: "A standard store with up to 100 products takes 4–6 weeks. A large catalogue or custom functionality takes 8–12 weeks. Timeline is agreed upfront." },
    ],
    related: ["shopify-development", "dynamic-website-development", "on-page-seo", "google-ads-ppc"],
  },

  "dynamic-website-development": {
    slug: "dynamic-website-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Dynamic Website Development",
    tagline: "Websites that update themselves — and grow with your business",
    heroDesc: "Dynamic websites pull content from a database, letting you update text, images, news, or products without touching code. Ideal for businesses that need fresh content without relying on a developer every time.",
    icon: "⚙️",
    metaTitle: "Dynamic Website Development | Praful Rahate — Mumbai",
    metaDesc: "Custom dynamic website development in Mumbai. Database-driven sites with CMS, admin panels, and easy content management. 5+ years experience.",
    benefits: [
      { icon: "📝", title: "Update Content Yourself", desc: "Add news, change pricing, publish blogs — all from a simple admin panel. No developer needed for day-to-day updates." },
      { icon: "🔄", title: "Always Fresh", desc: "Dynamic pages show real-time data — inventory levels, event dates, team members. Your website stays accurate automatically." },
      { icon: "🧱", title: "Modular & Extensible", desc: "Add new sections, modules, or features as your business grows. The architecture is designed to extend, not rewrite." },
      { icon: "🔒", title: "Secure Admin Access", desc: "Role-based access means your marketing team can update content while only you control settings and sensitive data." },
    ],
    process: [
      { step: "01", title: "Requirements Mapping", desc: "Understanding what content needs to be dynamic, who will manage it, and how often it changes." },
      { step: "02", title: "Database Design", desc: "Schema design that stores your content efficiently and retrieves it fast — no slow pages as your content grows." },
      { step: "03", title: "CMS / Admin Panel", desc: "A custom or WordPress-based admin panel tailored to your content types — not a generic, overwhelming dashboard." },
      { step: "04", title: "Frontend Development", desc: "Fast-loading, SEO-optimised pages that render dynamic content without sacrificing performance." },
      { step: "05", title: "Handover & Training", desc: "Full training so you manage your site confidently. Documentation provided for every content type." },
    ],
    technologies: ["WordPress", "PHP", "MySQL", "Node.js", "React.js", "MongoDB", "Custom CMS", "REST APIs", "Cloudflare"],
    faqs: [
      { q: "What's the difference between a static and dynamic website?", a: "Static sites show the same content to everyone. Dynamic sites pull from a database — so different users can see different content, and you can update it without code." },
      { q: "Do I need to know how to code to manage it?", a: "No. The admin panel is designed for non-technical users. If you can use Microsoft Word, you can update your dynamic website." },
      { q: "How much does a dynamic website cost?", a: "It depends on the number of content types, pages, and custom features. We'll give you a fixed-price quote after the discovery call." },
    ],
    related: ["ecommerce-website-development", "wordpress-development", "ui-ux-design", "on-page-seo"],
  },

  "static-website-development": {
    slug: "static-website-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Static Website Development",
    tagline: "Fast, secure, and cost-effective — your business online in days",
    heroDesc: "Static websites are the fastest type of website on the internet. No database, no server processing — pure HTML/CSS/JS delivered at lightning speed. Perfect for landing pages, portfolios, and businesses that don't need frequent content changes.",
    icon: "⚡",
    metaTitle: "Static Website Development | Praful Rahate — Mumbai",
    metaDesc: "Fast static website development in Mumbai. HTML, CSS, JS — no database overhead. Perfect for businesses, portfolios, landing pages. Loads in under 1 second.",
    benefits: [
      { icon: "🚀", title: "Fastest Load Times", desc: "Static sites load in under a second — no server-side processing, no database queries. Google rewards fast sites with higher rankings." },
      { icon: "🔐", title: "Maximum Security", desc: "No database means no SQL injection. No server-side code means no exploit surface. Static sites are inherently the most secure." },
      { icon: "💰", title: "Low Hosting Costs", desc: "Host on Netlify, Vercel, or GitHub Pages for near-zero cost. No expensive shared hosting or server maintenance." },
      { icon: "📱", title: "Pixel-Perfect on All Devices", desc: "Fully responsive, hand-coded for every screen size — no bloated theme overhead slowing you down." },
    ],
    process: [
      { step: "01", title: "Content & Structure", desc: "Finalising all copy, images, and page structure before design begins — so there are no gaps mid-build." },
      { step: "02", title: "Design Mockups", desc: "High-fidelity designs in Figma for your approval. Mobile and desktop versions presented together." },
      { step: "03", title: "Development", desc: "Hand-coded HTML/CSS/JS — clean, semantic markup with proper heading hierarchy and alt text for SEO." },
      { step: "04", title: "Performance Optimisation", desc: "WebP images, lazy loading, minified CSS/JS, and CDN setup for global speed." },
      { step: "05", title: "Deployment & DNS", desc: "Deployed to your chosen host. Domain DNS configured. SSL certificate activated." },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "GSAP", "Netlify", "Vercel", "Cloudflare CDN"],
    faqs: [
      { q: "Can a static website have contact forms and animations?", a: "Yes. Contact forms use services like Formspree or EmailJS. Animations use GSAP or CSS. A static site can look and behave dynamically — it just doesn't need a server for content." },
      { q: "What if I want to add a blog later?", a: "We can either add a headless CMS (like Contentful or Sanity) or convert the site to a dynamic WordPress build. The design carries over — the engine changes." },
    ],
    related: ["dynamic-website-development", "landing-page-design", "on-page-seo", "wordpress-development"],
  },

  "blog-website-development": {
    slug: "blog-website-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Blog Website Development",
    tagline: "Turn your expertise into a content engine that ranks",
    heroDesc: "A well-built blog does two things: establishes your authority and drives organic traffic from Google. We build blog websites that are fast, structured for SEO, and easy to publish from — so you focus on writing, not managing technology.",
    icon: "✍️",
    metaTitle: "Blog Website Development | Praful Rahate — Mumbai",
    metaDesc: "Professional blog website development in Mumbai. WordPress, custom CMS, SEO-optimised structure. Built for writers, educators, and businesses that want organic traffic.",
    benefits: [
      { icon: "📈", title: "SEO-First Architecture", desc: "Schema markup, canonical tags, category structure, and sitemap — all set up correctly from day one so posts rank faster." },
      { icon: "✍️", title: "Easy to Publish", desc: "Gutenberg block editor or a custom writing interface. Write, schedule, and publish without ever opening code." },
      { icon: "💬", title: "Reader Engagement", desc: "Comments, social sharing, newsletter signup, related posts — the features that turn one-time visitors into loyal readers." },
      { icon: "💰", title: "Monetisation Ready", desc: "Display ads (AdSense / Ezoic), affiliate links, sponsored posts, or paid memberships — the infrastructure is ready when you are." },
    ],
    process: [
      { step: "01", title: "Niche & Category Planning", desc: "Defining your topic pillars, URL structure, and category hierarchy for maximum SEO value from day one." },
      { step: "02", title: "Design & Readability", desc: "Typography-first design — comfortable line length, generous spacing, and mobile reading experience that keeps people on the page." },
      { step: "03", title: "CMS Setup", desc: "WordPress configured with the right plugins, no unnecessary bloat — fast even as the post count grows to thousands." },
      { step: "04", title: "SEO Configuration", desc: "Yoast or Rank Math, schema, sitemaps, internal linking structure, and Google Search Console verified." },
      { step: "05", title: "Launch & Monetisation Setup", desc: "AdSense verified, newsletter integration connected, social auto-posting configured." },
    ],
    technologies: ["WordPress", "Gutenberg Editor", "Yoast SEO", "Rank Math", "Mailchimp", "Google Search Console", "Cloudflare", "WP Rocket"],
    faqs: [
      { q: "Do I need WordPress for a blog?", a: "WordPress powers 43% of the internet's blogs for good reason — it's flexible, SEO-friendly, and has the best content management experience. We recommend it for most blogs. Custom options exist for specific needs." },
      { q: "How do I rank my blog on Google?", a: "Good ranking starts with the right technical setup (which We handle), then continues with consistent, high-quality content. I also offer SEO services separately to help you target the right keywords." },
    ],
    related: ["wordpress-development", "on-page-seo", "content-marketing", "dynamic-website-development"],
  },

  "wordpress-development": {
    slug: "wordpress-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "WordPress Development",
    tagline: "The world's most powerful CMS, built the right way",
    heroDesc: "WordPress powers 43% of all websites — but most WordPress sites are slow, insecure, and plugin-bloated. We build lean, fast, properly-architected WordPress sites that perform as well as custom-coded ones.",
    icon: "🅆",
    metaTitle: "WordPress Development | Praful Rahate — Mumbai",
    metaDesc: "Expert WordPress development in Mumbai. Custom themes, plugin development, performance optimisation, and maintenance. 5+ years. Fast, secure WordPress builds.",
    benefits: [
      { icon: "🚀", title: "High Performance", desc: "Proper caching, CDN, image optimisation, and minimal plugin usage — WordPress sites that score 90+ on Google PageSpeed." },
      { icon: "🔐", title: "Security Hardened", desc: "Login protection, file permission hardening, automatic backups, and WAF configured — keeping hackers out from day one." },
      { icon: "🎨", title: "Custom Theme Development", desc: "No overpriced premium themes with hundreds of unused features. We build exactly what you need — nothing more." },
      { icon: "🔧", title: "Custom Plugin Development", desc: "Need functionality that doesn't exist in any plugin? We build custom WordPress plugins that do exactly what your business needs." },
    ],
    process: [
      { step: "01", title: "Plugin Audit & Architecture", desc: "Deciding which plugins are genuinely needed, which to avoid, and where custom code is better than a plugin." },
      { step: "02", title: "Custom Theme Development", desc: "Built from a clean base or Underscores — no Avada, no bloat. Exactly the design, nothing else." },
      { step: "03", title: "Performance Setup", desc: "WP Rocket or custom caching, Cloudflare CDN, WebP images, lazy loading — fast on first load and every load after." },
      { step: "04", title: "Security Hardening", desc: "Two-factor auth, login URL change, file permission rules, automatic off-site backups, Wordfence or similar." },
      { step: "05", title: "Handover & Training", desc: "You get a WordPress site you know how to use. Video walkthrough and written guide included." },
    ],
    technologies: ["WordPress", "PHP", "MySQL", "Custom Themes", "Advanced Custom Fields", "WP Rocket", "Cloudflare", "Yoast SEO", "Wordfence"],
    faqs: [
      { q: "Why are so many WordPress sites slow?", a: "Because most use heavy page builders (Elementor, Divi) and install 30+ plugins they don't need. We build lightweight custom themes and use only the plugins that earn their place." },
      { q: "Can you fix or speed up my existing WordPress site?", a: "Yes. I offer WordPress audits covering speed, security, and SEO. Most sites see significant improvement without a full rebuild." },
      { q: "Will I be able to update content myself?", a: "Absolutely. WordPress is designed for non-technical users. I also add Advanced Custom Fields to make editing as simple as filling a form." },
    ],
    related: ["blog-website-development", "ecommerce-website-development", "website-maintenance", "on-page-seo"],
  },

  "shopify-development": {
    slug: "shopify-development",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Shopify Development",
    tagline: "India's most trusted ecommerce platform, done properly",
    heroDesc: "Shopify is the fastest path from idea to live store. We build custom Shopify themes, migrate existing stores, and extend Shopify's capabilities with custom apps — giving you an enterprise-grade store without the enterprise price.",
    icon: "🛍️",
    metaTitle: "Shopify Development | Praful Rahate — Mumbai",
    metaDesc: "Expert Shopify development in Mumbai. Custom themes, Shopify Plus, app development, store migration, and optimisation. 5+ years. Ritepack Industries case study.",
    benefits: [
      { icon: "🎨", title: "Custom Shopify Themes", desc: "Not just a modified free theme. A pixel-perfect custom Shopify store that reflects your brand and is designed for your specific product type." },
      { icon: "📦", title: "Inventory & Order Management", desc: "Shopify's backend is powerful out of the box. We configure it to match your fulfilment process — pick/pack, dropshipping, or digital products." },
      { icon: "🔌", title: "App Integrations", desc: "Klaviyo, Shiprocket, Gokwik, WhatsApp Business, loyalty programmes — integrated and configured to work together, not fight each other." },
      { icon: "📈", title: "Conversion Optimisation", desc: "Product page design, sticky cart, upsell flows, abandoned cart recovery — every touchpoint tested for maximum checkout completion." },
    ],
    process: [
      { step: "01", title: "Store Strategy", desc: "Product catalogue structure, collections, navigation, and checkout flow mapped before any design begins." },
      { step: "02", title: "Custom Theme Design", desc: "Figma designs for homepage, collection pages, product pages, and cart — optimised for conversion and brand alignment." },
      { step: "03", title: "Theme Development", desc: "Shopify Liquid, custom sections, metafields, and dynamic content — built to Shopify's performance standards." },
      { step: "04", title: "App Setup & Integration", desc: "Only the apps you genuinely need. Configured to work together without creating a slow, bloated store." },
      { step: "05", title: "Launch & Training", desc: "Go live checklist, staff training, and 30-day post-launch support included." },
    ],
    technologies: ["Shopify", "Shopify Liquid", "JavaScript", "Shopify APIs", "Klaviyo", "Razorpay", "Shiprocket", "Gokwik", "Google Analytics 4", "Meta Pixel"],
    faqs: [
      { q: "Is Shopify good for Indian businesses?", a: "Yes — Shopify now has full INR support, local payment gateways (Razorpay, PayU, Cashfree), and GST-compliant invoicing. It's a strong choice for D2C brands and B2B sellers alike." },
      { q: "Can you migrate my WooCommerce store to Shopify?", a: "Yes. We handle complete migrations of products, customers, and orders. SEO redirects are set up so you don't lose your Google rankings." },
      { q: "What's the difference between a free theme and a custom theme?", a: "A custom theme is designed specifically for your products and your customers. Free themes are generic — your store looks like thousands of others, and product pages aren't optimised for your specific use case." },
    ],
    related: ["ecommerce-website-development", "google-ads-ppc", "on-page-seo", "brand-identity-design"],
  },

  "website-maintenance": {
    slug: "website-maintenance",
    category: "Website Development",
    categorySlug: "website-development",
    title: "Website Maintenance",
    tagline: "Keep your website fast, secure, and up-to-date",
    heroDesc: "A website that isn't maintained becomes a liability — outdated plugins, broken links, and security vulnerabilities that hackers exploit. I offer monthly maintenance plans that keep your site fast, safe, and functional.",
    icon: "🔧",
    metaTitle: "Website Maintenance Services | Praful Rahate — Mumbai",
    metaDesc: "Website maintenance and support services in Mumbai. Monthly plans covering security updates, speed optimisation, content updates, and uptime monitoring.",
    benefits: [
      { icon: "🔐", title: "Security Updates", desc: "WordPress, plugin, and theme updates applied and tested monthly. Malware scans run weekly. Backups created before every update." },
      { icon: "⚡", title: "Performance Monitoring", desc: "PageSpeed scores tracked monthly. Images compressed, caches cleared, and performance issues fixed proactively." },
      { icon: "📝", title: "Content Updates", desc: "Need to change a price, add a team member, or update a blog? Monthly content update hours included in your plan." },
      { icon: "👁️", title: "Uptime Monitoring", desc: "24/7 automated monitoring. If your site goes down, I know before you do — and fix it immediately." },
    ],
    process: [
      { step: "01", title: "Site Audit", desc: "Baseline assessment of current speed, security, plugin versions, broken links, and SEO health." },
      { step: "02", title: "Monthly Updates", desc: "Core, plugin, and theme updates applied in a staging environment first, then pushed live after testing." },
      { step: "03", title: "Performance Review", desc: "Monthly PageSpeed report. Image optimisation, cache management, and CDN configuration reviewed." },
      { step: "04", title: "Content Updates", desc: "Your requested text, image, and page changes implemented within agreed turnaround time." },
      { step: "05", title: "Monthly Report", desc: "Simple PDF report — uptime, performance scores, updates applied, and security scan results." },
    ],
    technologies: ["WordPress", "ManageWP", "Cloudflare", "UptimeRobot", "Wordfence", "WP Rocket", "UpdraftPlus", "Sucuri"],
    faqs: [
      { q: "What happens if my site gets hacked?", a: "All maintenance plans include malware removal and site restoration as a priority response — no extra charge within the plan." },
      { q: "Can I cancel anytime?", a: "Yes, all plans are month-to-month with 30-day notice. No lock-in contracts." },
      { q: "Do you maintain non-WordPress sites?", a: "Yes — I maintain Shopify, custom HTML/PHP sites, and React/Next.js applications as well. Scope varies by platform." },
    ],
    related: ["wordpress-development", "technical-seo", "shopify-development", "dynamic-website-development"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 2 — WEBSITE DESIGN
  ══════════════════════════════════════════════════════════ */

  "ui-ux-design": {
    slug: "ui-ux-design",
    category: "Website Design",
    categorySlug: "website-design",
    title: "UI/UX Design",
    tagline: "Design that guides users — and grows your business",
    heroDesc: "UI is how it looks. UX is how it works. We design interfaces where both are inseparable — clean, purposeful, and built around how your users actually think and behave.",
    icon: "🎨",
    metaTitle: "UI/UX Design Services | Praful Rahate — Mumbai",
    metaDesc: "Professional UI/UX design services in Mumbai. Wireframes, prototypes, design systems, and user research. 5+ years. Interfaces that convert visitors into customers.",
    benefits: [
      { icon: "🔍", title: "Research-Led Design", desc: "Every design decision is backed by an understanding of your users — their goals, pain points, and the context in which they use your product." },
      { icon: "📐", title: "Wireframes Before Pixels", desc: "Structure and flow are agreed before colours are chosen. No expensive revisions because the concept wasn't validated first." },
      { icon: "📱", title: "Mobile-First Approach", desc: "Designed for the smallest screen first — then expanded for tablet and desktop. This guarantees a great experience everywhere." },
      { icon: "🧪", title: "Prototype & Test", desc: "Interactive prototypes let real users test the flow before a single line of code is written. Cheaper to fix a prototype than a built product." },
    ],
    process: [
      { step: "01", title: "Discovery & Research", desc: "Understanding your users, competitors, and business goals. Reviewing existing analytics and user feedback if available." },
      { step: "02", title: "Information Architecture", desc: "Sitemap and user flow — mapping every path a user can take through your product." },
      { step: "03", title: "Wireframes", desc: "Low-fidelity wireframes for every key screen. Structure and content hierarchy validated before design begins." },
      { step: "04", title: "High-Fidelity Design", desc: "Pixel-perfect designs in Figma with your brand colours, typography, and components." },
      { step: "05", title: "Interactive Prototype", desc: "A clickable prototype you can test, share with stakeholders, or hand directly to developers." },
    ],
    technologies: ["Figma", "Adobe XD", "Maze (user testing)", "Hotjar", "Miro", "Zeplin", "Lottie (animations)"],
    faqs: [
      { q: "Do you do UX research as part of the process?", a: "For larger projects, yes — competitor analysis, user interviews, and usability testing. For smaller projects, I bring 5+ years of accumulated user behaviour knowledge to the design decisions." },
      { q: "Will I receive editable design files?", a: "Yes. You receive the full Figma file with organised layers, components, and an auto layout system — ready for any developer to implement." },
      { q: "Can you redesign my existing website?", a: "Absolutely. I can audit your existing UX, identify the friction points causing drop-offs, and redesign only what needs to change — no unnecessary full rebuilds." },
    ],
    related: ["landing-page-design", "responsive-web-design", "brand-identity-design", "ecommerce-website-development"],
  },

  "landing-page-design": {
    slug: "landing-page-design",
    category: "Website Design",
    categorySlug: "website-design",
    title: "Landing Page Design",
    tagline: "One page. One goal. Maximum conversions.",
    heroDesc: "A landing page has one job — convert visitors. We design and build landing pages where every element, headline, image, and CTA button exists to serve that single goal.",
    icon: "🎯",
    metaTitle: "Landing Page Design | Praful Rahate — Mumbai",
    metaDesc: "High-converting landing page design in Mumbai. Lead generation, product launches, event registrations. A/B tested, mobile-optimised. 5+ years.",
    benefits: [
      { icon: "🎯", title: "Single Goal Focus", desc: "No navigation. No distractions. Every element on the page pushes one action — sign up, buy, call, or download." },
      { icon: "📊", title: "Conversion-Tested Layouts", desc: "Headline hierarchy, social proof placement, CTA positioning — based on conversion rate research, not guesswork." },
      { icon: "⚡", title: "Fast Load Time", desc: "Under 2 seconds on mobile. Slow landing pages bleed your ad spend — fast ones pay for themselves." },
      { icon: "🔬", title: "A/B Testing Ready", desc: "Built with clean structure so you can test different headlines, CTAs, or images without a redesign." },
    ],
    process: [
      { step: "01", title: "Goal & Audience Clarity", desc: "What action should the visitor take? Who are they? What objection do we need to overcome?" },
      { step: "02", title: "Copy Framework", desc: "Headline, sub-headline, benefits, social proof, and CTA copy framework — structure agreed before design." },
      { step: "03", title: "Design", desc: "Visual hierarchy that pulls the eye from headline to benefits to CTA in a natural, intuitive flow." },
      { step: "04", title: "Development", desc: "Pixel-perfect HTML/CSS build or integrated with your ad platform (Google Ads, Meta, etc.)." },
      { step: "05", title: "Analytics Setup", desc: "Goal conversion tracking in Google Analytics 4 and your ad platform. You see exactly how many leads the page generates." },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Figma", "Google Analytics 4", "Meta Pixel", "Hotjar", "Mailchimp / HubSpot"],
    faqs: [
      { q: "Do you write the copy for the landing page?", a: "We write the structural copy framework — headlines, sub-headlines, and CTA text. For detailed body copy, We work with your input or can refer a copywriter." },
      { q: "Can I use the landing page with Google Ads?", a: "Yes — and We'll configure your Google Ads conversion tracking so you know which ad group and keyword is driving leads." },
    ],
    related: ["ui-ux-design", "google-ads-ppc", "social-media-marketing", "on-page-seo"],
  },

  "responsive-web-design": {
    slug: "responsive-web-design",
    category: "Website Design",
    categorySlug: "website-design",
    title: "Responsive Web Design",
    tagline: "Pixel-perfect on every screen — phone, tablet, or desktop",
    heroDesc: "Over 70% of Indian internet users access websites on mobile. A site that doesn't work perfectly on a phone loses those visitors — and Google punishes it in rankings. Every site We build is responsive by design, not as an afterthought.",
    icon: "📱",
    metaTitle: "Responsive Web Design | Praful Rahate — Mumbai",
    metaDesc: "Mobile-first responsive web design in Mumbai. Pixel-perfect on every screen. Google's Core Web Vitals optimised. 5+ years. Serving SMEs across India.",
    benefits: [
      { icon: "📱", title: "Mobile-First Design", desc: "Designed for the phone first, then expanded — not the other way around. This guarantees the mobile experience is never an afterthought." },
      { icon: "🔍", title: "Google SEO Boost", desc: "Google uses mobile-first indexing. A properly responsive site ranks higher than one that's 'mobile-friendly' with pinch-to-zoom." },
      { icon: "👆", title: "Touch-Optimised", desc: "Tap targets sized correctly, swipe gestures where appropriate, and no hover-only interactions that break on touchscreens." },
      { icon: "⚡", title: "Performance on 4G", desc: "Optimised images served at the right resolution for each device. No 2MB desktop images loading on a phone's 4G connection." },
    ],
    process: [
      { step: "01", title: "Breakpoint Strategy", desc: "Defining the breakpoints that match your actual user device data, not generic desktop/tablet/mobile assumptions." },
      { step: "02", title: "Mobile Design First", desc: "All screens designed at 375px width first — forces content prioritisation and removes unnecessary elements." },
      { step: "03", title: "Fluid Layouts", desc: "CSS Grid and Flexbox — layouts that adapt fluidly, not just snap between fixed breakpoints." },
      { step: "04", title: "Image Optimisation", desc: "Responsive images with srcset, WebP format, and lazy loading — right image for every device." },
      { step: "05", title: "Cross-Device Testing", desc: "Tested on real devices and BrowserStack — iPhone, Samsung, iPad, and major desktop browsers." },
    ],
    technologies: ["CSS Grid", "Flexbox", "Media Queries", "WebP / AVIF Images", "Lazy Loading", "BrowserStack", "Chrome DevTools"],
    faqs: [
      { q: "My current website looks bad on mobile — can you fix it?", a: "Yes. Depending on how the site is built, I can either retrofit responsive styles or rebuild the layout properly. We'll advise which is the better investment after reviewing your site." },
    ],
    related: ["ui-ux-design", "landing-page-design", "static-website-development", "technical-seo"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 3 — BRANDING
  ══════════════════════════════════════════════════════════ */

  "brand-identity-design": {
    slug: "brand-identity-design",
    category: "Branding",
    categorySlug: "branding",
    title: "Brand Identity Design",
    tagline: "The complete visual system your business communicates with",
    heroDesc: "A brand identity is more than a logo. It's the colours, typography, imagery style, tone of voice, and visual language your business uses consistently across every touchpoint — from your website to your packaging to your WhatsApp profile.",
    icon: "🎭",
    metaTitle: "Brand Identity Design | Praful Rahate — Mumbai",
    metaDesc: "Professional brand identity design in Mumbai. Logo, colour palette, typography, brand guidelines. 5+ years. Build a brand people recognise and remember.",
    benefits: [
      { icon: "🔍", title: "Instant Recognition", desc: "Consistent visual identity makes your brand memorable. People start recognising you across channels — even without seeing your name." },
      { icon: "🤝", title: "Professional Credibility", desc: "A polished brand signals that you take your business seriously — which makes customers trust you enough to buy." },
      { icon: "📐", title: "Design Consistency", desc: "A brand system eliminates guesswork. Every future designer, social post, or ad uses the same colours, fonts, and style automatically." },
      { icon: "💰", title: "Premium Positioning", desc: "Strong branding lets you charge more. Customers perceive higher value — and pay it — when a brand looks and feels premium." },
    ],
    process: [
      { step: "01", title: "Brand Discovery", desc: "Understanding your business values, target audience, competitive landscape, and positioning before any design begins." },
      { step: "02", title: "Mood Board & Direction", desc: "3 visual directions presented — different aesthetics, colour philosophies, and typographic approaches. You choose the direction." },
      { step: "03", title: "Logo Development", desc: "The chosen direction developed into a full logo system — primary, secondary, icon-only, and reversed variants." },
      { step: "04", title: "Brand System Design", desc: "Colour palette, typography scale, icon style, photography direction, and pattern/texture library all defined and documented." },
      { step: "05", title: "Brand Guidelines Delivery", desc: "A comprehensive PDF (and Figma file) documenting every element — so anyone can use your brand correctly." },
    ],
    technologies: ["Adobe Illustrator", "Figma", "Adobe Photoshop", "Canva Pro (templates)", "Adobe InDesign (guidelines doc)"],
    faqs: [
      { q: "I already have a logo — do I need a full brand identity?", a: "If your logo was created without a defined system, you likely have inconsistency across touchpoints. A brand audit can identify what's working and what needs to be formalised." },
      { q: "What files do I receive?", a: "SVG, AI, EPS (vector), and PNG files for every logo variant. Brand guidelines PDF. Figma source file. All with commercial usage rights." },
    ],
    related: ["logo-design", "brand-guidelines", "ui-ux-design", "social-media-marketing"],
  },

  "logo-design": {
    slug: "logo-design",
    category: "Branding",
    categorySlug: "branding",
    title: "Logo Design",
    tagline: "A mark that stands for everything you do",
    heroDesc: "Your logo is the single most recognisable asset your business has. We design logos that work at 16px (favicon) and 16 feet (billboard) — timeless, versatile, and unmistakably yours.",
    icon: "✏️",
    metaTitle: "Logo Design Services | Praful Rahate — Mumbai",
    metaDesc: "Professional logo design in Mumbai. Custom logo creation with 3 concepts, unlimited revisions, all file formats. 5+ years. From ₹X. Starting SMEs to established brands.",
    benefits: [
      { icon: "🎨", title: "3 Unique Concepts", desc: "Three distinct design directions — not three versions of the same idea. You pick the direction that resonates, then we refine it." },
      { icon: "📐", title: "Scalable Vector Files", desc: "SVG, AI, and EPS files that look perfect at any size — from a 16px browser tab to a 10-foot banner." },
      { icon: "🌓", title: "All Variants Included", desc: "Full colour, monochrome, reversed, and icon-only versions — every situation your logo will appear in is covered." },
      { icon: "📋", title: "Commercial Rights", desc: "Full, unlimited commercial usage rights. You own the logo completely — no licensing restrictions, ever." },
    ],
    process: [
      { step: "01", title: "Brief & Research", desc: "Your business values, target audience, industry context, and any preferences. Competitor visual research." },
      { step: "02", title: "Concept Sketching", desc: "Ideas sketched and explored before going digital — finding the shapes and concepts that have real visual potential." },
      { step: "03", title: "Digital Concepts", desc: "3 polished logo concepts presented with context — shown on relevant applications (business card, website, signage)." },
      { step: "04", title: "Refinement", desc: "The chosen concept refined based on your feedback — type adjustments, colour tweaks, proportion changes." },
      { step: "05", title: "Final Delivery", desc: "All file formats, all colour variants, and a mini brand guide showing correct usage." },
    ],
    technologies: ["Adobe Illustrator", "Figma", "Adobe Photoshop"],
    faqs: [
      { q: "How many revisions are included?", a: "After the 3 concepts are presented, 3 rounds of revisions on the chosen direction. In practice, most projects are done in 2." },
      { q: "How long does logo design take?", a: "Initial concepts in 5–7 business days. Revisions typically add 2–4 days per round. A typical project completes in 2–3 weeks." },
    ],
    related: ["brand-identity-design", "brand-guidelines", "ui-ux-design"],
  },

  "brand-guidelines": {
    slug: "brand-guidelines",
    category: "Branding",
    categorySlug: "branding",
    title: "Brand Guidelines & Style Guide",
    tagline: "The rulebook that keeps your brand consistent everywhere",
    heroDesc: "Brand guidelines are the single document that ensures your website, social posts, packaging, and ads all look like they belong to the same company. We create clear, practical guidelines your team — and any future agency or freelancer — can actually follow.",
    icon: "📋",
    metaTitle: "Brand Guidelines Design | Praful Rahate — Mumbai",
    metaDesc: "Brand guidelines and style guide creation in Mumbai. Comprehensive brand manual covering logo usage, colours, typography, photography, and tone of voice.",
    benefits: [
      { icon: "✅", title: "Consistency Everywhere", desc: "Every touchpoint — website, print, social, email — looks cohesive and professionally unified." },
      { icon: "⏱️", title: "Faster Design Decisions", desc: "When the rules are defined, every design decision becomes faster and cheaper. No more 'what colour should I use?' paralysis." },
      { icon: "🤝", title: "Agency-Ready", desc: "When you hire any agency, designer, or freelancer in the future, hand them this document. They'll produce on-brand work from day one." },
      { icon: "📈", title: "Brand Value Over Time", desc: "Consistent brands build stronger recognition. Recognition builds trust. Trust drives purchase decisions." },
    ],
    process: [
      { step: "01", title: "Asset Audit", desc: "Reviewing your existing brand assets — logo, colours, fonts, imagery — to understand what's been defined and what's missing." },
      { step: "02", title: "Logo Usage Rules", desc: "Minimum sizes, clear space, acceptable backgrounds, prohibited uses — documented with visual examples." },
      { step: "03", title: "Colour System", desc: "Primary, secondary, and neutral palettes with HEX, RGB, CMYK, and Pantone values for every colour." },
      { step: "04", title: "Typography Guide", desc: "Heading hierarchy, body text specifications, web-safe fallbacks, and line height/spacing rules." },
      { step: "05", title: "Voice & Application", desc: "Tone of voice principles, photography style, icon style, and real-world application examples." },
    ],
    technologies: ["Adobe InDesign", "Figma", "Adobe Illustrator"],
    faqs: [
      { q: "How long are brand guidelines?", a: "Typically 20–40 pages — comprehensive enough to be useful, concise enough to actually be read and followed." },
      { q: "Do you include social media templates?", a: "Yes, if included in scope — editable Canva or Figma templates for your most common social post formats." },
    ],
    related: ["brand-identity-design", "logo-design", "social-media-marketing", "ui-ux-design"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 4 — DIGITAL MARKETING
  ══════════════════════════════════════════════════════════ */

  "google-ads-ppc": {
    slug: "google-ads-ppc",
    category: "Digital Marketing",
    categorySlug: "digital-marketing",
    title: "Google Ads & PPC Management",
    tagline: "Put your business in front of people actively searching for it",
    heroDesc: "Google Ads is the most intent-driven advertising channel in existence — people tell you exactly what they want by typing it. We build and manage campaigns where every rupee reaches someone who's already looking for what you offer.",
    icon: "📢",
    metaTitle: "Google Ads & PPC Management | Praful Rahate — Mumbai",
    metaDesc: "Expert Google Ads management in Mumbai. Search, Display, Shopping, YouTube. Measurable ROI, transparent reporting. 5+ years. Managing ₹X+ monthly ad spend.",
    benefits: [
      { icon: "🎯", title: "Precision Targeting", desc: "Reach people by keyword, location, device, time, and even income bracket. Your ads show to people most likely to become customers." },
      { icon: "📊", title: "Every Rupee Tracked", desc: "Conversion tracking set up from day one. You see exactly which keyword, ad, and campaign is generating leads or sales — and what each one costs." },
      { icon: "⚡", title: "Results from Day One", desc: "Unlike SEO, Google Ads drives traffic immediately. First leads can come within 48 hours of launch." },
      { icon: "🔄", title: "Continuous Optimisation", desc: "Monthly bid adjustments, keyword expansion, negative keyword additions, and A/B testing of ads — the account improves every month." },
    ],
    process: [
      { step: "01", title: "Keyword Research", desc: "Finding the exact terms your customers search, the volume they represent, and what competitors are bidding on them." },
      { step: "02", title: "Campaign Structure", desc: "Ad groups organised by intent and product type — not jammed into one broad campaign. Structure drives performance." },
      { step: "03", title: "Ad Copy Writing", desc: "Multiple headline and description variants tested. Ad copy that speaks to the searcher's specific intent." },
      { step: "04", title: "Conversion Tracking", desc: "Google Tag Manager setup, conversion goals configured, and call tracking (if needed) activated before spend begins." },
      { step: "05", title: "Monthly Reporting", desc: "Plain-English report every month — what you spent, what you got, and what we're changing to improve it." },
    ],
    technologies: ["Google Ads", "Google Tag Manager", "Google Analytics 4", "Google Search Console", "Semrush / Ahrefs", "Data Studio / Looker Studio"],
    faqs: [
      { q: "What budget do I need to start?", a: "A meaningful test of Google Ads for a local service business starts at ₹15,000–₹20,000/month in ad spend. My management fee is separate. We'll tell you honestly if your budget is too low to get useful data." },
      { q: "How long before I see results?", a: "First conversions typically come within the first week. Campaign optimisation improves results progressively over months 1–3." },
      { q: "Do you work with existing Google Ads accounts?", a: "Yes. We'll audit your existing account before taking it over — you'll see exactly what's underperforming and why." },
    ],
    related: ["social-media-marketing", "landing-page-design", "on-page-seo", "social-media-optimization"],
  },

  "social-media-marketing": {
    slug: "social-media-marketing",
    category: "Digital Marketing",
    categorySlug: "digital-marketing",
    title: "Social Media Marketing",
    tagline: "Build an audience that buys — not just likes",
    heroDesc: "Social media marketing done right drives real business outcomes — enquiries, sign-ups, and sales. We manage paid social campaigns on Meta (Facebook + Instagram), LinkedIn, and YouTube that reach your target customer and convert them.",
    icon: "📱",
    metaTitle: "Social Media Marketing | Praful Rahate — Mumbai",
    metaDesc: "Expert social media marketing in Mumbai. Facebook, Instagram, LinkedIn, YouTube campaigns. Lead generation, brand awareness, retargeting. Measurable results.",
    benefits: [
      { icon: "👥", title: "Precise Audience Targeting", desc: "Target by age, location, interest, behaviour, and lookalike audiences. Reach people who match your best existing customers." },
      { icon: "🔄", title: "Retargeting Campaigns", desc: "Show ads to people who visited your website, watched your video, or engaged with your profile — they're already warm leads." },
      { icon: "📊", title: "Full-Funnel Strategy", desc: "Awareness campaigns to introduce your brand, consideration campaigns to educate, and conversion campaigns to close — mapped to your funnel." },
      { icon: "🎨", title: "Creative That Stops the Scroll", desc: "Ad creative strategy, design direction, and copy — built to interrupt and engage, not blend into the feed." },
    ],
    process: [
      { step: "01", title: "Audience & Platform Strategy", desc: "Which platforms your customers actually use, what content they respond to, and which funnel stage to target first." },
      { step: "02", title: "Pixel / SDK Setup", desc: "Meta Pixel, Conversions API, and event tracking configured correctly — the foundation of all performance measurement." },
      { step: "03", title: "Campaign Build", desc: "Campaign objectives, ad sets, audiences, placements, and budgets structured for the algorithm to optimise effectively." },
      { step: "04", title: "Creative & Copy", desc: "Ad creative brief, visual direction, and copy written to the platform's native style — not repurposed TV ads." },
      { step: "05", title: "Optimise & Scale", desc: "Weekly performance review. Winners scaled, losers paused. Creative refreshed monthly to avoid ad fatigue." },
    ],
    technologies: ["Meta Business Suite", "Facebook Ads Manager", "LinkedIn Campaign Manager", "YouTube Ads", "Google Tag Manager", "Meta Pixel", "Looker Studio"],
    faqs: [
      { q: "What's the difference between boosting a post and running proper ads?", a: "Boosting is a simplified, less effective version of proper ads. Proper campaigns use Ads Manager with custom audiences, conversion objectives, pixel tracking, and optimised bidding — significantly more effective." },
      { q: "Which platform should I focus on?", a: "Depends on your audience. B2C products and services: Instagram and Facebook. B2B and professional services: LinkedIn. We'll recommend based on your specific customer profile." },
    ],
    related: ["google-ads-ppc", "social-media-optimization", "brand-identity-design", "content-marketing"],
  },

  "social-media-optimization": {
    slug: "social-media-optimization",
    category: "Digital Marketing",
    categorySlug: "digital-marketing",
    title: "Social Media Optimization (SMO)",
    tagline: "Grow your organic reach and build a community around your brand",
    heroDesc: "SMO is the organic side of social media — content strategy, profile optimisation, consistent posting, community engagement, and growing an audience that follows you because they genuinely want to. We help businesses build an authentic social media presence that supports long-term growth.",
    icon: "📈",
    metaTitle: "Social Media Optimization | Praful Rahate — Mumbai",
    metaDesc: "Social media optimization (SMO) services in Mumbai. Content strategy, profile setup, organic growth, community management. Instagram, Facebook, LinkedIn.",
    benefits: [
      { icon: "📅", title: "Consistent Presence", desc: "A content calendar that keeps your brand visible without the stress of 'what do I post today?'" },
      { icon: "🤝", title: "Community Building", desc: "Responding to comments and DMs, engaging with your audience, and building genuine relationships with followers." },
      { icon: "📊", title: "Analytics & Insights", desc: "Monthly review of what content performed and why — so the strategy gets smarter over time, not just repeated." },
      { icon: "🔗", title: "Profile Optimisation", desc: "Bio, highlights, link-in-bio, cover photos — every profile element optimised to convert a visitor into a follower or customer." },
    ],
    process: [
      { step: "01", title: "Profile Audit", desc: "Reviewing existing profiles for completeness, consistency, and conversion optimisation." },
      { step: "02", title: "Content Strategy", desc: "Content pillars, post types, tone of voice, and hashtag strategy defined for your audience." },
      { step: "03", title: "Content Calendar", desc: "Monthly calendar planned and approved in advance — no last-minute scrambling." },
      { step: "04", title: "Content Creation", desc: "Graphics, captions, and short-form video content created to your brand's visual identity." },
      { step: "05", title: "Engagement & Reporting", desc: "Comments monitored, DMs responded to, and monthly performance report delivered." },
    ],
    technologies: ["Meta Business Suite", "LinkedIn Pages", "Canva Pro", "Buffer / Hootsuite", "Later (scheduling)", "Sprout Social"],
    faqs: [
      { q: "How many posts per week?", a: "Typically 3–5 per week per platform, depending on the package. Consistency beats frequency — 3 strong posts outperform 7 mediocre ones." },
    ],
    related: ["social-media-marketing", "brand-identity-design", "content-marketing", "google-ads-ppc"],
  },

  "content-marketing": {
    slug: "content-marketing",
    category: "Digital Marketing",
    categorySlug: "digital-marketing",
    title: "Content Marketing",
    tagline: "Attract customers by being genuinely useful, not just visible",
    heroDesc: "Content marketing is the long game — creating articles, guides, videos, and resources that your customers find useful, which builds trust and drives them toward buying from you. We build content strategies and produce content that ranks on Google and converts readers into leads.",
    icon: "✍️",
    metaTitle: "Content Marketing Services | Praful Rahate — Mumbai",
    metaDesc: "Strategic content marketing in Mumbai. Blog articles, SEO content, lead magnets, case studies, email sequences. Content that ranks and converts.",
    benefits: [
      { icon: "🔍", title: "SEO-Driven Content", desc: "Content targeted at keywords your customers search — so articles rank on Google and deliver consistent, compounding traffic." },
      { icon: "🤝", title: "Trust Before Sale", desc: "Helpful content builds expertise and trust. Customers who consume your content convert at significantly higher rates than cold visitors." },
      { icon: "♻️", title: "Compound Returns", desc: "Unlike ads, content keeps working. A well-ranked article from 3 years ago still sends traffic today — with zero ongoing spend." },
      { icon: "📧", title: "Lead Generation", desc: "Guides, checklists, and templates capture email addresses — building an audience you own and can market to indefinitely." },
    ],
    process: [
      { step: "01", title: "Content Audit", desc: "Reviewing what you have — what's ranking, what's not, what gaps exist in your content relative to your target keywords." },
      { step: "02", title: "Keyword & Topic Research", desc: "Finding the questions your customers are asking and the search volume behind each opportunity." },
      { step: "03", title: "Content Calendar", desc: "Monthly content plan with topics, target keywords, content types, and expected outcomes." },
      { step: "04", title: "Content Production", desc: "Articles, guides, or videos produced to a brief — factually accurate, useful, and optimised for the target keyword." },
      { step: "05", title: "Publish, Promote & Measure", desc: "Published with proper SEO markup, promoted on social and email, and tracked in Google Search Console." },
    ],
    technologies: ["Google Search Console", "Ahrefs / Semrush", "WordPress", "Yoast SEO / Rank Math", "Google Analytics 4", "Mailchimp"],
    faqs: [
      { q: "How long before content marketing shows results?", a: "SEO-focused content typically starts ranking in 3–6 months. Some competitive keywords take longer. This is a long-term investment, not a quick-win channel." },
    ],
    related: ["on-page-seo", "blog-website-development", "social-media-optimization", "technical-seo"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 5 — APP DEVELOPMENT
  ══════════════════════════════════════════════════════════ */

  "android-app-development": {
    slug: "android-app-development",
    category: "App Development",
    categorySlug: "app-development",
    title: "Android App Development",
    tagline: "Native Android apps built for India's largest device platform",
    heroDesc: "Android powers over 95% of smartphones in India. We build native and cross-platform Android apps that are fast, reliable, and designed around how Indian users actually use their phones — with offline support, regional language readiness, and low-bandwidth optimisation.",
    icon: "🤖",
    metaTitle: "Android App Development | Praful Rahate — Mumbai",
    metaDesc: "Expert Android app development in Mumbai. Native, React Native, Flutter. Play Store submission. 5+ years. Business apps, ecommerce, booking systems, custom tools.",
    benefits: [
      { icon: "⚡", title: "Native Performance", desc: "Apps built for Android's OS — smooth 60fps animations, fast camera access, and battery-efficient background processes." },
      { icon: "📱", title: "India-Optimised", desc: "UPI payment integration, Hindi/regional language support, offline functionality for patchy connectivity." },
      { icon: "🔒", title: "Play Store Ready", desc: "Built to Google's developer policies — correct permissions, privacy policy compliance, and Play Store listing optimised for search." },
      { icon: "📊", title: "Analytics Built In", desc: "Firebase Analytics integrated from day one — you see exactly how users navigate the app and where they drop off." },
    ],
    process: [
      { step: "01", title: "Feature Scoping", desc: "Defining the MVP feature set — what must be in v1 vs what can come in v2. Prevents scope creep and budget overruns." },
      { step: "02", title: "UI/UX Design", desc: "Screen designs following Material Design guidelines, adapted for your brand. Prototype tested before development." },
      { step: "03", title: "Development", desc: "React Native or native Java/Kotlin — recommended based on your long-term iOS plans and budget." },
      { step: "04", title: "Testing", desc: "Functional testing across multiple Android versions and screen sizes. QA before Play Store submission." },
      { step: "05", title: "Play Store Submission & Training", desc: "App Store listing setup, screenshots, store optimisation (ASO), and submission. Your team trained to manage releases." },
    ],
    technologies: ["React Native", "Flutter", "Java / Kotlin", "Firebase", "Razorpay / UPI", "Google Maps API", "Android Studio", "Play Store"],
    faqs: [
      { q: "Should We build native Android or cross-platform?", a: "If you also need iOS, cross-platform (React Native or Flutter) saves significant cost. If Android-only and performance is critical, native is better. We'll recommend based on your specific use case." },
      { q: "What's an MVP and why should We start with one?", a: "Minimum Viable Product — the smallest version of your app that delivers value to users. Launch it, get real feedback, and build features people actually want instead of assuming." },
    ],
    related: ["ios-app-development", "react-native-development", "business-process-automation", "ui-ux-design"],
  },

  "ios-app-development": {
    slug: "ios-app-development",
    category: "App Development",
    categorySlug: "app-development",
    title: "iOS App Development",
    tagline: "Premium iOS apps for Apple's demanding, high-value audience",
    heroDesc: "iPhone users represent a disproportionately high-value customer segment — higher average order values, higher engagement, and higher willingness to pay for quality. We build iOS apps that meet Apple's exacting standards and your users' expectations.",
    icon: "🍎",
    metaTitle: "iOS App Development | Praful Rahate — Mumbai",
    metaDesc: "Expert iOS app development in Mumbai. Swift, React Native, Flutter. App Store submission. 5+ years. Business apps, ecommerce, booking systems.",
    benefits: [
      { icon: "✨", title: "Apple-Quality Standards", desc: "iOS apps are held to higher UI standards by Apple and by users. Every interaction, animation, and transition built to feel premium." },
      { icon: "🔐", title: "App Store Compliant", desc: "Built within Apple's strict guidelines from day one — no last-minute redesigns to pass App Store review." },
      { icon: "💳", title: "Apple Pay / In-App Purchases", desc: "Apple Pay and in-app purchase (IAP) integration for frictionless payments — a major conversion advantage." },
      { icon: "📱", title: "iPhone & iPad Ready", desc: "Adaptive layouts that work beautifully on iPhone SE, iPhone Pro Max, and iPad — reaching the full iOS device range." },
    ],
    process: [
      { step: "01", title: "Feature & Platform Scoping", desc: "iOS-specific features like Widgets, Siri shortcuts, Apple Watch companion, or SharePlay — scoped if valuable for your use case." },
      { step: "02", title: "UI/UX Design", desc: "Human Interface Guidelines-compliant design with your brand layered on top — familiar to iOS users, distinctive to your brand." },
      { step: "03", title: "Development", desc: "Swift / SwiftUI for native, or React Native / Flutter for cross-platform — recommended based on your full project scope." },
      { step: "04", title: "TestFlight Beta", desc: "Distributed to beta testers via TestFlight for real-world feedback before public launch." },
      { step: "05", title: "App Store Submission", desc: "Store listing, screenshots, keywords, and App Store Optimisation (ASO) set up for discoverability." },
    ],
    technologies: ["Swift / SwiftUI", "React Native", "Flutter", "Xcode", "TestFlight", "Apple Pay", "Firebase", "App Store Connect"],
    faqs: [
      { q: "Should We build for iOS only or Android too?", a: "For most Indian businesses, We recommend starting with Android (larger market share) and adding iOS if your target customer is in the higher-income segment. For SaaS or B2B tools, both are usually needed." },
    ],
    related: ["android-app-development", "react-native-development", "ui-ux-design", "business-process-automation"],
  },

  "react-native-development": {
    slug: "react-native-development",
    category: "App Development",
    categorySlug: "app-development",
    title: "React Native App Development",
    tagline: "One codebase, two platforms — without compromising performance",
    heroDesc: "React Native lets you build iOS and Android apps from one codebase — significantly reducing development time and cost. We build React Native apps that feel native, perform well, and are maintainable long-term by any developer.",
    icon: "⚛️",
    metaTitle: "React Native App Development | Praful Rahate — Mumbai",
    metaDesc: "Expert React Native development in Mumbai. Cross-platform iOS and Android apps. 5+ years. Faster delivery, lower cost, native feel. Business apps, tools, ecommerce.",
    benefits: [
      { icon: "💰", title: "60–70% Lower Cost", desc: "One codebase for iOS and Android instead of two. Significantly less development time, lower cost, and one team to maintain it." },
      { icon: "⚡", title: "Near-Native Performance", desc: "React Native uses native UI components — not a WebView. Your app looks and feels native to both platforms." },
      { icon: "🔄", title: "Faster Updates", desc: "Over-the-air (OTA) updates via Expo or CodePush — push bug fixes and minor updates without going through the App Store review process." },
      { icon: "📦", title: "Large Ecosystem", desc: "Access to thousands of battle-tested libraries for maps, payments, analytics, authentication, and more." },
    ],
    process: [
      { step: "01", title: "Architecture Planning", desc: "Expo or bare React Native? Navigation library, state management, and API integration patterns decided upfront for long-term maintainability." },
      { step: "02", title: "UI Component Design", desc: "A design system built for both platforms — handling the differences between iOS and Android conventions elegantly." },
      { step: "03", title: "Development", desc: "Clean, documented React Native code with TypeScript — maintainable by any developer, not just me." },
      { step: "04", title: "Platform-Specific Testing", desc: "Tested on real iOS and Android devices — not just simulators. Edge cases caught before they reach users." },
      { step: "05", title: "Dual Store Submission", desc: "App Store and Play Store submissions handled simultaneously. Both live within days of each other." },
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Redux / Zustand", "React Navigation", "Firebase", "Razorpay", "CodePush", "Jest"],
    faqs: [
      { q: "React Native vs Flutter — which is better?", a: "Both are excellent. React Native has a larger ecosystem and is easier to find developers for. Flutter produces slightly better animation performance. For most business apps, React Native is the pragmatic choice." },
    ],
    related: ["android-app-development", "ios-app-development", "business-process-automation", "ui-ux-design"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 6 — SEO
  ══════════════════════════════════════════════════════════ */

  "technical-seo": {
    slug: "technical-seo",
    category: "SEO",
    categorySlug: "seo",
    title: "Technical SEO",
    tagline: "Make your website something Google can actually understand",
    heroDesc: "Technical SEO is the foundation that all other SEO sits on. If Google can't crawl, index, and understand your website properly, your content and backlinks won't matter. We audit and fix the technical issues that silently kill rankings.",
    icon: "⚙️",
    metaTitle: "Technical SEO Services | Praful Rahate — Mumbai",
    metaDesc: "Expert technical SEO in Mumbai. Site audits, Core Web Vitals, structured data, crawl fixes, HTTPS, speed optimisation. 5+ years. Real rankings improvements.",
    benefits: [
      { icon: "🔍", title: "Full Site Audit", desc: "Every page crawled — broken links, redirect chains, duplicate content, missing meta tags, thin content, and crawl errors all identified." },
      { icon: "⚡", title: "Core Web Vitals Fix", desc: "LCP, FID/INP, and CLS scores improved to pass Google's page experience thresholds — a direct ranking factor." },
      { icon: "🏗️", title: "Structured Data / Schema", desc: "JSON-LD schema markup added for your content type — rich results that increase click-through rates significantly." },
      { icon: "📱", title: "Mobile Usability", desc: "Mobile-first indexing requires your mobile version to be perfect. We fix tap target sizes, font sizes, and viewport configuration." },
    ],
    process: [
      { step: "01", title: "Crawl & Audit", desc: "Screaming Frog crawl + manual review of Google Search Console data. Every issue categorised by impact." },
      { step: "02", title: "Priority Fix List", desc: "Issues ranked by SEO impact — critical fixes first, then improvements, then enhancements. Transparent prioritisation." },
      { step: "03", title: "Fix Implementation", desc: "Canonical tags, robots.txt, XML sitemap, redirect chains, internal link structure, schema markup — all corrected." },
      { step: "04", title: "Core Web Vitals", desc: "PageSpeed analysis, image compression, lazy loading, JavaScript deferring, and server response time optimised." },
      { step: "05", title: "Verification & Monitoring", desc: "Google Search Console monitored for crawl errors post-fix. Monthly check to catch regressions." },
    ],
    technologies: ["Google Search Console", "Screaming Frog", "Ahrefs", "GTmetrix", "Lighthouse", "Schema Markup Generator", "Cloudflare"],
    faqs: [
      { q: "How do I know if my site has technical SEO problems?", a: "If you have content but no organic traffic, or your Google Search Console shows crawl errors and indexing issues, you likely have technical problems. We'll do a quick audit to confirm." },
      { q: "Will fixing technical SEO immediately improve my rankings?", a: "For sites with significant technical issues, yes — improvements are often seen within 4–8 weeks of fixes being indexed. For sites already technically sound, other factors (content, backlinks) matter more." },
    ],
    related: ["on-page-seo", "local-seo", "website-maintenance", "content-marketing"],
  },

  "on-page-seo": {
    slug: "on-page-seo",
    category: "SEO",
    categorySlug: "seo",
    title: "On-Page SEO",
    tagline: "Optimise every page to rank for the keywords your customers search",
    heroDesc: "On-page SEO is making each page of your website as relevant as possible to the search terms your customers use. I combine keyword research, content optimisation, and strategic internal linking to help your pages rank higher — and stay there.",
    icon: "📝",
    metaTitle: "On-Page SEO Services | Praful Rahate — Mumbai",
    metaDesc: "Expert on-page SEO in Mumbai. Keyword research, meta tags, content optimisation, internal linking, image alt text. Sustainable rankings. 5+ years.",
    benefits: [
      { icon: "🔑", title: "Keyword Research", desc: "Finding the exact search terms your customers use — volume, competition, and intent all considered before optimising." },
      { icon: "📝", title: "Content Optimisation", desc: "Existing content improved to be more relevant, more complete, and better structured than the pages currently ranking above you." },
      { icon: "🔗", title: "Internal Linking", desc: "Strategic internal links distribute page authority through your site and help Google understand your content hierarchy." },
      { icon: "📊", title: "Meta Tag Optimisation", desc: "Title tags and meta descriptions written to be both keyword-relevant and compelling enough to earn the click from the results page." },
    ],
    process: [
      { step: "01", title: "Keyword Research & Mapping", desc: "Target keyword identified for every page. Intent classified (informational, commercial, transactional) and priority assigned." },
      { step: "02", title: "Content Gap Analysis", desc: "What's missing from your page compared to the top-ranking pages for each target keyword." },
      { step: "03", title: "On-Page Optimisation", desc: "H1, H2, meta title, meta description, alt text, URL slug, and body content optimised for target keyword without stuffing." },
      { step: "04", title: "Internal Link Audit", desc: "Anchor text strategy for internal links. Orphaned pages connected to the site's main content hubs." },
      { step: "05", title: "Track & Refine", desc: "Rankings monitored in Google Search Console monthly. Pages updated as ranking data reveals refinement opportunities." },
    ],
    technologies: ["Google Search Console", "Ahrefs / Semrush", "Yoast SEO / Rank Math", "Screaming Frog", "SurferSEO"],
    faqs: [
      { q: "How long does on-page SEO take to show results?", a: "Typically 2–4 months for pages to move significantly in rankings after optimisation, depending on competition. Lower-competition keywords move faster." },
      { q: "Do you write new content or improve existing content?", a: "Both — and which is more effective depends on your situation. We'll audit first and recommend the most efficient approach." },
    ],
    related: ["technical-seo", "local-seo", "content-marketing", "blog-website-development"],
  },

  "local-seo": {
    slug: "local-seo",
    category: "SEO",
    categorySlug: "seo",
    title: "Local SEO",
    tagline: "Rank on Google Maps and local search when nearby customers look for you",
    heroDesc: "When someone searches 'web developer near me' or 'digital marketing Mumbai,' local SEO determines whether you show up in the Map Pack. We set up and optimise your Google Business Profile and local presence to dominate searches in your area.",
    icon: "📍",
    metaTitle: "Local SEO Services | Praful Rahate — Mumbai",
    metaDesc: "Expert local SEO in Mumbai. Google Business Profile optimisation, local citations, Maps ranking, review management. 5+ years. Get found by nearby customers.",
    benefits: [
      { icon: "🗺️", title: "Google Maps Ranking", desc: "Appearing in the Map Pack (the 3 businesses shown above organic results) drives significantly higher local traffic and calls." },
      { icon: "⭐", title: "Review Management", desc: "Strategy for generating more 5-star reviews — a major local ranking factor and the first thing potential customers read." },
      { icon: "📋", title: "Citation Building", desc: "Consistent business name, address, and phone number (NAP) across 50+ local directories — essential for Maps ranking." },
      { icon: "📍", title: "Local Content", desc: "Location-specific pages that rank for '[service] in [city/area]' searches — capturing intent-rich local traffic." },
    ],
    process: [
      { step: "01", title: "Google Business Profile Audit", desc: "Complete review of your GBP — completeness, category selection, attribute optimisation, photo quality." },
      { step: "02", title: "GBP Optimisation", desc: "Business description, services, products, Q&A, and regular posts configured to maximise local ranking signals." },
      { step: "03", title: "Citation Audit & Cleanup", desc: "Inconsistent NAP data across directories identified and corrected — a common but significant local ranking barrier." },
      { step: "04", title: "Review Generation Strategy", desc: "A practical system for asking satisfied customers to leave Google reviews — automated or manual, depending on your volume." },
      { step: "05", title: "Local Page Creation", desc: "Location-specific service pages on your website optimised for 'service in city' search queries." },
    ],
    technologies: ["Google Business Profile", "Moz Local", "BrightLocal", "Whitespark", "Google Search Console", "Ahrefs"],
    faqs: [
      { q: "My business isn't shown on Google Maps at all — can you fix this?", a: "Yes. This usually means either GBP isn't set up, is unverified, or is in penalty. We'll diagnose and resolve the root cause." },
      { q: "How many reviews do I need to rank in the Map Pack?", a: "No fixed number — but review count, review recency, and star rating all factor in. Consistent new reviews matter more than a burst of old ones." },
    ],
    related: ["technical-seo", "on-page-seo", "google-ads-ppc", "content-marketing"],
  },

  /* ══════════════════════════════════════════════════════════
     CATEGORY 7 — BUSINESS DEVELOPMENT SOLUTIONS
  ══════════════════════════════════════════════════════════ */

  "business-process-automation": {
    slug: "business-process-automation",
    category: "Business Solutions",
    categorySlug: "business-solutions",
    title: "Business Process Automation",
    tagline: "Stop doing manually what software can do automatically",
    heroDesc: "Every business has processes that eat time — data entry, report generation, invoice creation, approval workflows, and communication triggers. I identify these and build software that runs them automatically, freeing your team for the work that actually requires a human.",
    icon: "🤖",
    metaTitle: "Business Process Automation | Praful Rahate — Mumbai",
    metaDesc: "Custom business process automation in Mumbai. Workflow tools, script development, API integrations, automated reporting. 5+ years. Real time savings for SMEs.",
    benefits: [
      { icon: "⏱️", title: "Hours Saved Daily", desc: "Processes that take your team hours manually — data entry, report generation, notifications — completed in seconds automatically." },
      { icon: "❌", title: "Eliminate Human Error", desc: "Manual processes create errors. Automated ones don't forget steps, don't miscalculate, and don't take shortcuts when busy." },
      { icon: "📈", title: "Scale Without Headcount", desc: "Your business can handle 10× the volume with automation — without needing to hire 10× the people." },
      { icon: "💡", title: "Insight From Data", desc: "Automated reporting means decisions are made on current data, not last month's manually compiled spreadsheet." },
    ],
    process: [
      { step: "01", title: "Process Discovery", desc: "Understanding exactly how the current process works — every step, every decision, every exception. I document before We build." },
      { step: "02", title: "Automation Design", desc: "Mapping the automated version — what triggers it, what it does, what it outputs, and how exceptions are handled." },
      { step: "03", title: "Tool or Custom Build Decision", desc: "Sometimes Zapier + existing tools is the right answer. Sometimes custom code is needed. We'll recommend honestly." },
      { step: "04", title: "Development & Testing", desc: "Built and tested with real data — including the edge cases that break automation in the real world." },
      { step: "05", title: "Handover & Monitoring", desc: "Staff trained. Monitoring set up so failures are caught immediately. Documentation provided." },
    ],
    technologies: ["Node.js / Python", "Zapier / Make (Integromat)", "Google Apps Script", "REST APIs", "Webhooks", "MySQL / MongoDB", "Google Sheets API", "Twilio (WhatsApp/SMS)"],
    faqs: [
      { q: "Can you automate processes that involve WhatsApp or email?", a: "Yes. WhatsApp Business API, Gmail API, and Outlook — automated messages triggered by events in your system (new order, payment received, appointment booked, etc.)." },
      { q: "Do I need to be technical to manage the automation?", a: "No. We build dashboards or simple admin interfaces so you can monitor and pause automations without touching code." },
    ],
    related: ["custom-business-software", "crm-erp-development", "android-app-development", "react-native-development"],
  },

  "custom-business-software": {
    slug: "custom-business-software",
    category: "Business Solutions",
    categorySlug: "business-solutions",
    title: "Custom Business Software",
    tagline: "Software built around how your business actually works",
    heroDesc: "Off-the-shelf software is built for the average business. Your business isn't average. We build custom web applications, internal tools, and browser-based utilities that do exactly what your team needs — nothing more, nothing less.",
    icon: "💻",
    metaTitle: "Custom Business Software Development | Praful Rahate — Mumbai",
    metaDesc: "Custom business software development in Mumbai. Internal tools, web applications, browser utilities, data converters. 5+ years. AksharShift case study.",
    benefits: [
      { icon: "🎯", title: "Exactly What You Need", desc: "Built for your specific workflow — not a generic product you spend months configuring to approximate what you actually need." },
      { icon: "🔗", title: "Integrated With Your Systems", desc: "Connects to your existing software, spreadsheets, and databases — no manual data transfer between tools." },
      { icon: "👥", title: "Your Team Owns It", desc: "No per-seat licensing, no vendor lock-in, no price hike next year. You own the code and can extend it with any developer." },
      { icon: "🚀", title: "Immediate ROI", desc: "Custom tools that save 2 hours/day pay for themselves in weeks. The return on bespoke software is measurable." },
    ],
    process: [
      { step: "01", title: "Problem Definition", desc: "Not 'what should the software do?' but 'what problem is costing your business time or money?' The solution follows from the problem." },
      { step: "02", title: "Requirements Specification", desc: "Every feature, user role, input, output, and edge case documented and agreed before development begins." },
      { step: "03", title: "Prototype / Proof of Concept", desc: "A working prototype of the core functionality — validated with real users before full development scope is committed." },
      { step: "04", title: "Development", desc: "Clean, documented code. Built iteratively with regular demos — you see progress every week, not at the end." },
      { step: "05", title: "Deployment & Handover", desc: "Deployed to your server or cloud. Full documentation and training. Source code handed over." },
    ],
    technologies: ["React.js", "Node.js", "PHP", "Python", "MySQL / PostgreSQL", "REST APIs", "Google Sheets API", "Firebase", "AWS / Google Cloud"],
    faqs: [
      { q: "How is this different from hiring a software development agency?", a: "You work directly with our team — the person writing the code. No account manager, no Chinese-whisper briefings. Faster decisions, better outcomes, and you know exactly who to call when something needs changing." },
      { q: "Do you have a case study for this?", a: "Yes — AksharShift, the font converter I built for a print media company in Thane. A tool that saves their editorial team hours of manual work daily. You can try it live on my Work page." },
    ],
    related: ["business-process-automation", "crm-erp-development", "ecommerce-website-development", "android-app-development"],
  },

  "crm-erp-development": {
    slug: "crm-erp-development",
    category: "Business Solutions",
    categorySlug: "business-solutions",
    title: "CRM & ERP System Development",
    tagline: "Custom CRM and ERP that fits your business — not the other way around",
    heroDesc: "Generic CRMs like Salesforce and Zoho are powerful, but they're designed for generic businesses. When your sales process, customer lifecycle, or operations don't fit the template, a custom CRM or ERP gives you the control you need without paying for features you'll never use.",
    icon: "🏢",
    metaTitle: "Custom CRM & ERP Development | Praful Rahate — Mumbai",
    metaDesc: "Custom CRM and ERP system development in Mumbai. Sales pipelines, customer management, inventory, invoicing, reporting. 5+ years. Built for your business.",
    benefits: [
      { icon: "👥", title: "Your Sales Process", desc: "Custom pipeline stages that match how you actually sell — not a generic 5-stage funnel that doesn't reflect your reality." },
      { icon: "📦", title: "Inventory & Operations", desc: "Stock levels, purchase orders, supplier management, and fulfilment workflows — connected in one system." },
      { icon: "💰", title: "Invoicing & Payments", desc: "GST-compliant invoice generation, payment tracking, and overdue alerts — automating your accounts receivable." },
      { icon: "📊", title: "Real-Time Reporting", desc: "Dashboards that show today's pipeline value, this month's revenue, and team performance — without manual spreadsheet compilation." },
    ],
    process: [
      { step: "01", title: "Business Process Mapping", desc: "Every customer touchpoint, internal workflow, and reporting requirement documented before architecture is designed." },
      { step: "02", title: "Data Model Design", desc: "How customers, deals, products, orders, and transactions relate to each other — designed for your specific business model." },
      { step: "03", title: "UI/UX Design", desc: "Interfaces designed for the people who'll use them daily — sales reps, ops managers, and finance teams all have different needs." },
      { step: "04", title: "Development", desc: "Built iteratively. Core CRM features first, then ERP modules — each phase usable before the next begins." },
      { step: "05", title: "Data Migration & Training", desc: "Existing data migrated from spreadsheets or legacy systems. Every user trained on their specific role." },
    ],
    technologies: ["React.js", "Node.js", "MySQL / PostgreSQL", "Redis", "REST APIs", "Razorpay", "GST Invoice APIs", "AWS / GCP", "Twilio"],
    faqs: [
      { q: "Why not just use Zoho or Salesforce?", a: "If a standard CRM fits your process, We'll recommend it — it'll be faster and cheaper. But if your business has custom pricing logic, complex approval workflows, or deeply integrated operations, a custom build gives you control those platforms can't." },
    ],
    related: ["business-process-automation", "custom-business-software", "ecommerce-website-development", "dynamic-website-development"],
  },

};

// ── Helper: get service by slug ────────────────────────────────
function getServiceBySlug(slug) {
  return SERVICES_DATA[slug] || null;
}

// ── Helper: get all services in a category ────────────────────
function getServicesByCategory(categorySlug) {
  return Object.values(SERVICES_DATA).filter(s => s.categorySlug === categorySlug);
}

// ── Helper: get all categories ────────────────────────────────
const SERVICE_CATEGORIES = {
  "website-development": { label: "Website Development", icon: "🌐" },
  "website-design":      { label: "Website Design",      icon: "🎨" },
  "branding":            { label: "Branding",            icon: "🎭" },
  "digital-marketing":   { label: "Digital Marketing",   icon: "📢" },
  "app-development":     { label: "App Development",     icon: "📱" },
  "seo":                 { label: "SEO",                 icon: "🔍" },
  "business-solutions":  { label: "Business Solutions",  icon: "💡" },
};

// Make globally available
window.SERVICES_DATA = SERVICES_DATA;
window.getServiceBySlug = getServiceBySlug;
window.getServicesByCategory = getServicesByCategory;
window.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
