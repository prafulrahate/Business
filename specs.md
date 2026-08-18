# Technical & UI/UX Specifications (specs.md)

## 1. Technology Stack
- **Structure**: Semantic HTML5.
- **Styling**: Vanilla CSS (CSS Variables, Grid, Flexbox, no Tailwind to maintain maximum custom control).
- **Interactivity & Animation**: Vanilla JavaScript and GSAP (GreenSock Animation Platform) for high-performance scroll triggers and animations.
- **Icons**: Phosphor Icons (or similar modern icon set).
- **Fonts**: Modern geometric sans-serif (e.g., 'Inter', 'Outfit', or 'Plus Jakarta Sans') for a professional, highly readable editorial look.

## 2. UI/UX Guidelines (Specification-Based)

### 2.1. Design Philosophy
Transitioning from an "AI Vibe-coded" (neon, heavy 3D, overwhelming animations) to a **Human-Crafted, Specification-Based** approach. 
- **Utilitarian & Clean**: Focus on readability, accessibility, and clear visual hierarchy.
- **Grid System**: Strict 8pt or 12-column grid alignment for all components.
- **Negative Space**: Generous, consistent padding and margins (using CSS clamp for responsiveness) to let content breathe.

### 2.2. Typography Scale
- **H1 (Hero)**: `clamp(3rem, 6vw, 5rem)` - Bold, tight tracking.
- **H2 (Section Titles)**: `clamp(2rem, 4vw, 3.5rem)`
- **H3 (Card/Panel Titles)**: `1.5rem` to `2rem`
- **Body**: `1rem` to `1.125rem` (16px - 18px), line-height: 1.6.

### 2.3. Color Palette
- **Primary Background**: Clean, deep professional dark `#0a0a0c` or `#111111`.
- **Text Primary**: Off-white `#f4f4f5` for reduced eye strain.
- **Text Secondary**: Subtle gray `#a1a1aa`.
- **Accent Color**: A single, refined brand color (e.g., sophisticated indigo or electric blue) used sparingly for CTAs, links, and active states. Avoid excessive glowing drop-shadows.
- **Borders/Dividers**: Very subtle borders `rgba(255, 255, 255, 0.08)` to define structure without visual noise.

### 2.4. Animations & Interactions
- **Micro-interactions**: Subtle hover states (e.g., slight background color shift, subtle transform). No dramatic scaling or harsh glowing.
- **Scroll Reveals**: Smooth, fast fade-up (`opacity: 0` to `1`, `translateY: 20px` to `0`) using GSAP. Keep durations under `0.6s` to feel snappy and responsive.
- **Avoid**: Continuous looping animations that distract from reading, extreme 3D parallax unless specifically serving a storytelling purpose.

## 3. Data Architecture
- Services data is centralized in `js/services-data.js` and rendered dynamically via URL parameters in `service.html`.
