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
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("http://127.0.0.1:5180/", { waitUntil: "domcontentloaded", timeout: 15000 });

  await page.click('[data-testid="add-patient"]');
  await page.click('[data-testid="tab-relations"]');
  await page.select('[data-testid="relation-type"]', "Sister");
  await page.type('[data-testid="relation-name"]', "Amjad");
  await page.type('[data-testid="relation-phone"]', "0305268894");
  await page.click('[data-testid="relation-submit"]');
  await page.screenshot({ path: "/tmp/shots/p2-relations.png" });

  await page.click('[data-testid="tab-identities"]');
  await page.select('[data-testid="identity-type"]', "CNIC");
  await page.type('[data-testid="identity-value"]', "45504-8958878-9");
  await page.click('[data-testid="identity-submit"]');
  await page.screenshot({ path: "/tmp/shots/p2-identities.png" });

  // fill required basic fields + a phone so save succeeds
  await page.click('[data-testid="tab-basic"]');
  await page.type('[data-testid="field-name"]', "Test Patient");
  await page.type('[data-testid="field-age"]', "30");
  await page.select('[data-testid="field-sex"]', "F");
  await page.click('[data-testid="tab-phones"]');
  await page.type('[data-testid="phone-number"]', "300 1112223");
  await page.click('[data-testid="phone-submit"]');

  await page.click('[data-testid="patient-form-save"]');
  await page.screenshot({ path: "/tmp/shots/p2-after-save.png" });

  // validation check: open add, save immediately
  await page.click('[data-testid="add-patient"]');
  await page.click('[data-testid="patient-form-save"]');
  await page.screenshot({ path: "/tmp/shots/p2-validation.png" });
  await page.click('[data-testid="patient-form-cancel"]');

  // view panel on seeded patient with relations+identities (Amina Raza)
  const viewBtns = await page.$$('[data-testid="action-view"]');
  await viewBtns[0].click();
  await page.screenshot({ path: "/tmp/shots/p2-view-panel.png" });

  console.log("ERRORS:", JSON.stringify(errors));
  await browser.close();
})();
