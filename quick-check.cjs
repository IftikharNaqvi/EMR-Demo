const puppeteer = require("puppeteer-core");
const CHROME_PATH =
  "/home/claude/.cache/puppeteer/chrome/linux-131.0.6778.204/chrome-linux64/chrome";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });

  await page.goto("http://127.0.0.1:5180/", { waitUntil: "domcontentloaded", timeout: 15000 });
  await page.click('[data-testid="add-patient"]');
  await page.click('[data-testid="tab-phones"]');
  await page.type('[data-testid="phone-number"]', "300 9998887");
  await page.click('[data-testid="phone-submit"]');
  await page.click('[data-testid="phone-row-menu"]');
  await page.screenshot({ path: "/tmp/shots/fix-check-menu.png" });
  await browser.close();
  console.log("DONE");
})();
