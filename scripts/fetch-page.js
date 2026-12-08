// Lädt eine öffentliche Webseite mit dem vorinstallierten Headless-Chromium
// (Playwright) und speichert das gerenderte HTML in eine Datei.
// Gedacht für den wöchentlichen Spielergebnis-Check (badhub.de / BVRP).
//
// Aufruf: node scripts/fetch-page.js <URL> <Zieldatei>
// Ausgabe: Seitentitel auf stdout; Exit-Code 2, falls nach Wartezeit
// weiterhin eine Zwischenseite ("Just a moment...") angezeigt wird.

const fs = require('fs');
const { chromium } = require('playwright');

const [url, outFile] = process.argv.slice(2);
if (!url || !outFile) {
  console.error('Aufruf: node scripts/fetch-page.js <URL> <Zieldatei>');
  process.exit(1);
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    // Einer eventuellen Zwischenseite etwas Zeit geben, sich aufzulösen.
    let title = await page.title();
    for (let i = 0; i < 20 && /just a moment/i.test(title); i++) {
      await page.waitForTimeout(1500);
      title = await page.title();
    }
    fs.writeFileSync(outFile, await page.content());
    console.log(title);
    if (/just a moment/i.test(title)) process.exitCode = 2;
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
