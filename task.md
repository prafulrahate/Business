# Agile Task Tracker (task.md)

## Epic 1: Project Restructuring & Documentation
- [x] Create `BRD.md` (Business Requirements Document).
- [x] Create `specs.md` (Technical & UI/UX Specifications).
- [x] Create `gemini.md` (Project Context History).
- [x] Create `task.md` (Agile tracking).

## Epic 2: UI/UX Refactoring (De-Vibecoding)
- [x] **Typography Audit**: Update `style.css` to enforce a strict typography scale (remove random font sizes, standardize `clamp()` usage).
- [x] **Color & Glow Reduction**: Audit CSS for excessive `box-shadow` glows and heavy gradients. Replace with clean borders and subtle surface colors.
- [x] **Spacing & Grid Alignment**: Ensure all sections (`.container`, `.section-padding`) use consistent spacing variables.
- [x] **Animation Simplification**: Tone down GSAP animations. Make them faster, subtler, and ensure they don't block interaction or overlap content.
- [x] **Hero Section Cleanup**: Make the hero section more professional, readable, and focused on the core value proposition.

## Epic 3: Feature Implementation
- [x] **Projects/Portfolio Section**: Add a dedicated section on the homepage highlighting `Ritepack Industries` and `Millenium Varun`. Include case study narrative on "reducing time and effort."
- [x] **Dynamic Service Pages Finishing**: Ensure `service.html` perfectly renders all 26 services with the new clean UI specifications.
- [x] **Mega Menu Polish**: Ensure the mega menu aligns with the new structural grid and typography rules.

## Epic 4: Optimization & Launch Prep
- [x] SEO Meta tags and structure audit.
- [x] Mobile responsiveness final pass.
- [x] Performance testing (LCP, CLS, INP).

## Epic 4: Static Site Generation for Services
- [x] Set up Node.js build script with JSDOM.
- [x] Generate static HTML files for all 26+ services into `services/` directory.
- [x] Refactor internal links to point to the new static pages.
- [x] Validate styling and scripts on the new pages.
