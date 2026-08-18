const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'css', 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Replace arbitrary font sizes with semantic variables
// We'll map roughly:
// < 0.8rem -> var(--text-xs)
// 0.8 to 0.95rem -> var(--text-sm)
// 1rem to 1.15rem -> var(--text-base)
// 1.2rem to 1.4rem -> var(--text-lg)
// 1.5rem to 1.8rem -> var(--text-xl)
// > 2rem up to 3rem -> var(--text-3xl)
// clamp for headings -> var(--text-5xl), var(--text-4xl), etc.

css = css.replace(/font-size:\s*clamp\([^)]+\);/g, (match) => {
  if (match.includes('6vw, 5.5rem') || match.includes('10vw, 9rem') || match.includes('7vw, 7rem') || match.includes('6vw, 5rem')) return 'font-size: var(--text-5xl);';
  if (match.includes('5vw, 4.5rem') || match.includes('5vw, 4rem')) return 'font-size: var(--text-4xl);';
  if (match.includes('4vw, 3.5rem') || match.includes('3vw, 3rem') || match.includes('3.5vw, 2.8rem')) return 'font-size: var(--text-3xl);';
  if (match.includes('3vw, 2.5rem') || match.includes('2.5vw, 2.25rem') || match.includes('8vw, 2.5rem')) return 'font-size: var(--text-2xl);';
  if (match.includes('1.8vw, 1.4rem') || match.includes('2vw, 1.6rem')) return 'font-size: var(--text-xl);';
  if (match.includes('1.5vw, 1.25rem') || match.includes('1.6vw, 1.2rem') || match.includes('1.4vw, 1.15rem') || match.includes('1.5vw, 1.15rem')) return 'font-size: var(--text-lg);';
  return match;
});

// Replace fixed rem/em/px values
css = css.replace(/font-size:\s*([0-9.]+)rem;/g, (match, val) => {
  const v = parseFloat(val);
  if (v <= 0.78) return 'font-size: var(--text-xs);';
  if (v <= 0.95) return 'font-size: var(--text-sm);';
  if (v <= 1.0) return 'font-size: var(--text-base);';
  if (v <= 1.2) return 'font-size: var(--text-lg);';
  if (v <= 1.4) return 'font-size: var(--text-xl);';
  if (v <= 1.8) return 'font-size: var(--text-2xl);';
  if (v <= 3.0) return 'font-size: var(--text-3xl);';
  if (v > 3.0) return 'font-size: var(--text-5xl);';
  return match;
});

// Special fixes
css = css.replace(/font-size:\s*16px;/g, 'font-size: var(--text-base);');
css = css.replace(/font-size:\s*0\.6em;/g, 'font-size: var(--text-xs);');

fs.writeFileSync(cssPath, css);
console.log('Typography scale updated.');
