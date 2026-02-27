const { test } = require('@playwright/test');
const { login } = require('../Utils/login');
const ExcelJS = require('exceljs');

test.setTimeout(0);

/* ======================
DATE FUNCTIONS
====================== */

function parseDate(text) {
  const [d, m, y] = text.trim().split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getDuration(start, end) {
  return Math.floor(
    Math.abs(end - start) / (1000 * 60 * 60 * 24)
  ) + 1;
}

function getExpectedDates(period) {

  if (!period || !period.includes('to')) return null;

  const [start, end] = period.split('to').map(v => v.trim());

  return {
    start: parseDate(start),
    end: parseDate(end)
  };
}

/* ======================
LAST 8 MONTH FILTER
====================== */

function last8Months() {

  const today = new Date();
  const start = new Date();
  start.setMonth(start.getMonth() - 8);

  const format = d =>
    `${String(d.getDate()).padStart(2,'0')}-${String(
      d.getMonth()+1
    ).padStart(2,'0')}-${d.getFullYear()}`;

  return { from: format(start), to: format(today) };
}

/* ======================
EXCEL REPORT
====================== */

async function generateExcel(data) {

  const wb = new ExcelJS.Workbook();
  const sheet = wb.addWorksheet('Campaign Report');

  sheet.columns = [
    { header:'Campaign', key:'campaign', width:35 },
    { header:'State', key:'state', width:20 },
    { header:'Period', key:'period', width:35 },
    { header:'Expected Duration', key:'expected', width:20 },
    { header:'Actual Duration', key:'actual', width:20 }
  ];

  sheet.getRow(1).font = { bold:true };

  data.forEach(r => sheet.addRow(r));

  await wb.xlsx.writeFile('Campaign_Duration_Report.xlsx');

  console.log('✅ Excel Generated');
}

/* ======================
MAIN TEST
====================== */

test('Campaign Duration Validation (All Pages)', async ({ page }) => {

  await login(page);

  await page.goto(
    'https://capturastg.eflag.in/admin/campaigns',
    { waitUntil:'networkidle' }
  );

  const range = last8Months();

  console.log(`Filter From: ${range.from}`);
  console.log(`Filter To: ${range.to}`);

  /* ======================
     STATE → COMPLETED
  ====================== */

  await page.locator('input.select-dropdown').first().click();

  await page.locator('ul.select-dropdown:visible')
    .locator('li span', { hasText:/^Completed$/ })
    .first()
    .click();

  await page.keyboard.press('Escape');

  console.log('✅ Completed Selected');

/* ======================
   DATE FILTER (NO CALENDAR POPUP)
====================== */

await page.evaluate(({ from, to }) => {

  const fromInput = document.querySelector('input[name="from_date"]');
  const toInput = document.querySelector('input[name="to_date"]');

  fromInput.value = from;
  toInput.value = to;

  // trigger events (VERY IMPORTANT)
  fromInput.dispatchEvent(new Event('change', { bubbles: true }));
  toInput.dispatchEvent(new Event('change', { bubbles: true }));

}, range);

console.log('✅ Date Filters Applied');

/* ======================
   PAGINATION VALIDATION (FIXED)
====================== */

let report = [];
let pageNumber = 1;

while (true) {

  console.log(`\n📄 Checking Page ${pageNumber}`);

  // wait table load
  await page.waitForSelector('table tbody tr');

  const rows = page.locator('table tbody tr');
  const count = await rows.count();

  for (let i = 0; i < count; i++) {

    const row = rows.nth(i);

    const campaign =
      (await row.locator('td').nth(1).innerText()).trim();

    const state =
      await row.locator('td').nth(3).innerText();

    const period =
      await row.locator('td').nth(5).innerText();

    const durationText =
      await row.locator('td').nth(6).innerText();

    const dates = getExpectedDates(period);
    if (!dates) continue;

    const expected =
      getDuration(dates.start, dates.end);

    const actual =
      parseInt(durationText.replace(/\D/g,'')) || 0;

    if (expected !== actual) {

      console.log(`❌ ${campaign}`);

      report.push({
        campaign,
        state,
        period,
        expected,
        actual
      });

    } else {
      console.log(`✅ ${campaign}`);
    }
  }

/* ======================
   NEXT PAGE (FINAL FIX)
====================== */

const nextBtn = page.locator('a[rel="next"]', {
  hasText: 'Next'
});

// last page check
if (!(await nextBtn.count())) {
  console.log('✅ Last Page Reached');
  break;
}

// capture first row before click
const firstRowBefore =
  await page.locator('table tbody tr').first().innerText();

await nextBtn.first().click();

// wait for AJAX table refresh
await page.waitForFunction(
  previous =>
    document.querySelector('table tbody tr')?.innerText !== previous,
  firstRowBefore
);

pageNumber++;
}

console.log('\n======= FINAL REPORT =======');
console.table(report);

await generateExcel(report);
});


