// Renders manual.html to an A4 PDF.
// Usage (from the repo root, after npm install):
//   node docs/handleiding/pdf.cjs ["out.pdf"] [source.html]
// Default: manual.html → "Handleiding website Praathuis.pdf" in the repo root.
// For the agenda manual: node docs/handleiding/pdf.cjs "Handleiding agenda en website Praathuis.pdf" agenda.html
// It prints the free space above each page's footer; a negative number
// means that page overflows and the text must be shortened.
const path = require('path');
const { chromium } = require('playwright');
const out = process.argv[2] || path.join(__dirname, '..', '..', 'Handleiding website Praathuis.pdf');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, process.argv[3] || 'manual.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const over = await p.$$eval('.page', ps => ps.map((x, i) => {
    const foot = x.querySelector('.foot').getBoundingClientRect().top;
    const last = [...x.children].filter(c => !c.classList.contains('foot')).pop().getBoundingClientRect().bottom;
    return (i + 1) + ':' + Math.round(foot - last);
  }));
  console.log('space above footer (px):', over.join(' '));
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('written:', out);
})();
