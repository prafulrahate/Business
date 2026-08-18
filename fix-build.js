const fs = require('fs');

const t = fs.readFileSync('service-template.html', 'utf8');
const b = fs.readFileSync('build-services.js', 'utf8');

// Extract from service-template.html
const startMarker = 'function benefitsHTML() {';
const endMarker = '  document.getElementById(\\'sp-main\\').innerHTML = html;';

const tStart = t.indexOf(startMarker);
const tEnd = t.indexOf(endMarker) + endMarker.length;
const extracted = t.substring(tStart, tEnd);

// Replace in build-services.js
const bStart = b.indexOf('function benefitsHTML() {');
const bEnd = b.indexOf('  document.getElementById(\\'sp-main\\').innerHTML = html;');

if (bStart !== -1 && bEnd !== -1) {
  const newB = b.substring(0, bStart) + extracted + b.substring(bEnd + endMarker.length);
  fs.writeFileSync('build-services.js', newB);
  console.log('Fixed build-services.js');
} else {
  console.log('Could not find markers in build-services.js');
}
