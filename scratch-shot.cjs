const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('http://localhost:4200/', { waitUntil: 'networkidle' });
  const out = process.env.TEMP + '/butcher-home.png';
  await p.screenshot({ path: out, fullPage: false });
  console.log('SAVED ' + out);
  console.log('H1:', await p.title());
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
