/**
 * ============================================================
 * SITE CONFIGURATION — Edit this file to update your brand
 * across the entire website without touching other files.
 * ============================================================
 */
const SITE_CONFIG = {

  // ── Business Identity ────────────────────────────────────
  businessName: "Praful Rahate",
  tagline: "Your Vision, Our Craft.",
  subTagline: "5 years of building digital products that perform.",
  heroHeadline: ["YOUR VISION,", "OUR CRAFT."],

  // ── Contact ──────────────────────────────────────────────
  phone: "+91-XXXXXXXXXX",       // [TODO] Replace with real number
  email: "hello@prafulrahate.com", // [TODO] Replace with real email
  location: "Mumbai, Maharashtra, India",
  whatsapp: "91XXXXXXXXXX",          // [TODO] digits only, no + or spaces

  // ── Social Links ─────────────────────────────────────────
  social: {
    linkedin: "https://linkedin.com/in/prafulrahate",  // [TODO]
    instagram: "https://instagram.com/praful_rahate",    // [TODO]
    twitter: "https://twitter.com/prafulrahate",      // [TODO]
    github: "https://github.com/prafulrahate",       // [TODO]
  },

  // ── Calendly / Call Scheduling ───────────────────────────
  scheduleCall: "https://calendly.com/prafulrahate",     // [TODO] or replace with mailto

  // ── Stats ─────────────────────────────────────────────── 
  stats: [
    { value: 5, suffix: "+", label: "Years of Experience" },
    { value: 200, suffix: "+", label: "Projects Delivered" },
    { value: 150, suffix: "+", label: "Happy Clients" },
    { value: 7, suffix: "", label: "Service Verticals" },
  ],

};

// Make config globally available
window.SITE_CONFIG = SITE_CONFIG;
