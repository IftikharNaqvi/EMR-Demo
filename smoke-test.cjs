const puppeteer = require("puppeteer-core");

const CHROME_PATH =
  "/home/claude/.cache/puppeteer/chrome/linux-131.0.6778.204/chrome-linux64/chrome";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });

  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });

  await page.goto("http://127.0.0.1:5180/", { waitUntil: "networkidle0" });
  await page.screenshot({ path: "/tmp/shots/01-patients-list.png" });

  // Open Add dialog
  await page.click('[data-testid="add-patient"]');
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: "/tmp/shots/02-add-dialog-basic.png" });

  // Fill basic tab
  await page.type('[data-testid="field-name"]', "Test Patient");
  await page.type('[data-testid="field-age"]', "30");
  await page.select('[data-testid="field-sex"]', "F");

  // Go to phones tab
  await page.click('[data-testid="tab-phones"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/03-phones-tab-empty.png" });

  await page.type('[data-testid="phone-number"]', "300 9998887");
  await page.click('[data-testid="phone-submit"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/04-phones-tab-one-entry.png" });

  // Open kebab menu on the phone row
  await page.click('[data-testid="phone-row-menu"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/05-phone-row-menu-open.png" });
  await page.click('[data-testid="phone-row-menu"]'); // close it

  // Go to relations tab
  await page.click('[data-testid="tab-relations"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.select('[data-testid="relation-type"]', "Sister");
  await page.type('[data-testid="relation-name"]', "Amjad");
  await page.type('[data-testid="relation-phone"]', "0305268894");
  await page.click('[data-testid="relation-submit"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/06-relations-tab.png" });

  // Go to identities tab
  await page.click('[data-testid="tab-identities"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.select('[data-testid="identity-type"]', "CNIC");
  await page.type('[data-testid="identity-value"]', "45504-8958878-9");
  await page.click('[data-testid="identity-submit"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/07-identities-tab.png" });

  // Save patient
  await page.click('[data-testid="patient-form-save"]');
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: "/tmp/shots/08-after-save-list.png" });

  // Test validation: open Add again, hit Save immediately (should show tab error dots)
  await page.click('[data-testid="add-patient"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.click('[data-testid="patient-form-save"]');
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/09-validation-errors.png" });
  await page.click('[data-testid="patient-form-cancel"]');

  // Test View action on an existing seeded patient
  await new Promise((r) => setTimeout(r, 150));
  const viewButtons = await page.$$('[data-testid="action-view"]');
  await viewButtons[0].click();
  await new Promise((r) => setTimeout(r, 150));
  await page.screenshot({ path: "/tmp/shots/10-view-detail-panel.png" });

  console.log("ERRORS:", JSON.stringify(errors, null, 2));
  await browser.close();
})();
