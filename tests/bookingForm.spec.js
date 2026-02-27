// const { test } = require('@playwright/test');
// const { login } = require('../Utils/login');
// const ExcelJS = require('exceljs');

// test.setTimeout(0);

// // ✅ Date Parser
// function parseDate(dateString) {
//   const [day, month, year] = dateString.trim().split('-');
//   return new Date(year, month - 1, day);
// }

// // ✅ Excel Generator
// async function generateExcelReport(mismatches) {

//   const workbook = new ExcelJS.Workbook();
//   const sheet = workbook.addWorksheet('Booking Validation');

//   sheet.columns = [
//     { header: 'Booking Form', key: 'bookingForm', width: 30 },
//     { header: 'Start Date', key: 'startDate', width: 15 },
//     { header: 'End Date', key: 'endDate', width: 15 },
//     { header: 'Expected Duration', key: 'expected', width: 20 },
//     { header: 'Actual Duration', key: 'actual', width: 20 }
//   ];

//   sheet.getRow(1).font = { bold: true };

//   mismatches.forEach(data => sheet.addRow(data));

//   await workbook.xlsx.writeFile('Booking_Form_Report.xlsx');

//   console.log('✅ Excel Report Generated');
// }

// test('Validate Booking Form Duration - All Pages', async ({ page }) => {

//   await login(page);

//   await page.goto('https://capturastg.eflag.in/admin/booking_forms');

//   let mismatches = [];

//   // 🔥 Pagination Loop
//   while (true) {

//     await page.waitForSelector('table tbody tr');

//     const rows = page.locator('table tbody tr');
//     const rowCount = await rows.count();

//     console.log(`Checking ${rowCount} rows`);

//     for (let i = 0; i < rowCount; i++) {

//       const row = rows.nth(i);

//       const bookingForm = await row.locator('td').nth(0).innerText();
//       const startDateText = await row.locator('td').nth(9).innerText();
//       const endDateText = await row.locator('td').nth(10).innerText();
//       const durationText = await row.locator('td').nth(11).innerText();

//       if (!startDateText || !endDateText) continue;

//       const startDate = parseDate(startDateText);
//       const endDate = parseDate(endDateText);

//       const expectedDuration =
//         Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

//       const actualDuration = parseInt(durationText.trim()) || 0;

//       if (expectedDuration !== actualDuration) {
//         mismatches.push({
//           bookingForm,
//           startDate: startDateText,
//           endDate: endDateText,
//           expected: expectedDuration,
//           actual: actualDuration
//         });

//         console.log(`❌ ${bookingForm}`);
//       } else {
//         console.log(`✅ ${bookingForm}`);
//       }
//     }

//     // ===============================
//     // ✅ PERFECT NEXT BUTTON LOGIC
//     // ===============================

//     const nextButton = page.getByRole('link', { name: /Next/i });

//     // Next button hi nahi mila → last page
//     if (!(await nextButton.isVisible())) {
//       console.log('Pagination finished');
//       break;
//     }

//     // Disabled check (BEST METHOD)
//     const isDisabled = await nextButton.evaluate(el =>
//       el.closest('li')?.classList.contains('disabled')
//     );

//     if (isDisabled) {
//       console.log('Last page reached');
//       break;
//     }

//     // Click next page
//     await Promise.all([
//       page.waitForLoadState('networkidle'),
//       nextButton.click()
//     ]);
//   }

//   console.log("======= FINAL REPORT =======");

//   console.table(mismatches);

//   await generateExcelReport(mismatches);

// });



// //scan 1000 at a time


// // const { test } = require('@playwright/test');
// // const { login } = require('../Utils/login');
// // const ExcelJS = require('exceljs');

// // test.setTimeout(0);

// // // ✅ Date Parser
// // function parseDate(dateString) {
// //   const [day, month, year] = dateString.trim().split('-');
// //   return new Date(year, month - 1, day);
// // }

// // // ✅ Excel Generator
// // async function generateExcelReport(mismatches) {

// //   const workbook = new ExcelJS.Workbook();
// //   const sheet = workbook.addWorksheet('Booking Validation');

// //   sheet.columns = [
// //     { header: 'Booking Form', key: 'bookingForm', width: 30 },
// //     { header: 'Start Date', key: 'startDate', width: 15 },
// //     { header: 'End Date', key: 'endDate', width: 15 },
// //     { header: 'Expected Duration', key: 'expected', width: 20 },
// //     { header: 'Actual Duration', key: 'actual', width: 20 }
// //   ];

// //   sheet.getRow(1).font = { bold: true };

// //   mismatches.forEach(data => sheet.addRow(data));

// //   await workbook.xlsx.writeFile('Booking_Form_Report.xlsx');

// //   console.log('✅ Excel Report Generated');
// // }

// // test('FAST Booking Form Duration Validation', async ({ page }) => {

// //   await login(page);

// //   await page.goto('https://capturastg.eflag.in/admin/booking_forms');

// //   // ====================================================
// //   // ✅ STEP 1 — SELECT 1000 RECORDS PER PAGE
// //   // ====================================================

// //   // dropdown open
// //   await page.getByText('Per page').locator('..').getByText('1000').click();

// //   // wait reload
// //   await page.waitForLoadState('networkidle');

// //   console.log('✅ Per Page set to 1000');

// //   let mismatches = [];

// //   // ====================================================
// //   // 🔥 PAGINATION LOOP
// //   // ====================================================
// //   while (true) {

// //     await page.waitForSelector('table tbody tr');

// //     const rows = page.locator('table tbody tr');
// //     const rowCount = await rows.count();

// //     console.log(`Scanning ${rowCount} records`);

// //     for (let i = 0; i < rowCount; i++) {

// //       const row = rows.nth(i);

// //       const bookingForm = await row.locator('td').nth(0).innerText();
// //       const startDateText = await row.locator('td').nth(9).innerText();
// //       const endDateText = await row.locator('td').nth(10).innerText();
// //       const durationText = await row.locator('td').nth(11).innerText();

// //       if (!startDateText || !endDateText) continue;

// //       const startDate = parseDate(startDateText);
// //       const endDate = parseDate(endDateText);

// //       const expectedDuration =
// //         Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

// //       const actualDuration = parseInt(durationText.trim()) || 0;

// //       if (expectedDuration !== actualDuration) {
// //         mismatches.push({
// //           bookingForm,
// //           startDate: startDateText,
// //           endDate: endDateText,
// //           expected: expectedDuration,
// //           actual: actualDuration
// //         });
// //       }
// //     }

// //     // ====================================================
// //     // ✅ NEXT PAGE FAST CHECK
// //     // ====================================================

// //     const nextButton = page.getByRole('link', { name: /Next/i });

// //     if (!(await nextButton.isVisible())) {
// //       console.log('Pagination finished');
// //       break;
// //     }

// //     const disabled = await nextButton.evaluate(el =>
// //       el.closest('li')?.classList.contains('disabled')
// //     );

// //     if (disabled) {
// //       console.log('Last page reached');
// //       break;
// //     }

// //     console.log('➡️ Moving to next 1000 records');

// //     await Promise.all([
// //       page.waitForLoadState('networkidle'),
// //       nextButton.click()
// //     ]);
// //   }

// //   console.log(`✅ Total mismatches: ${mismatches.length}`);

// //   await generateExcelReport(mismatches);

// // });
