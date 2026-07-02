const config = require("./config");
const dataStore = require("./dataStore");
const mailer = require("./mailer");
const report = require("./report");
const emailTemplate = require("./emailTemplate");

async function runReport(refDate = new Date()) {
  let records;
  try {
    records = dataStore.load(config.dataFilePath);
  } catch (err) {
    if (err instanceof dataStore.DataFileError) {
      console.error(err.message);
      await safeSendAlert(err.message);
      return;
    }
    throw err;
  }

  const yesterday = report.getPreviousDate(refDate);
  const yesterdayRecords = report.filterByDate(records, yesterday);

  if (yesterdayRecords.length === 0) {
    console.log(`No sales data for ${yesterday}. Sending no-sales notice.`);
    await sendReportSafely(emailTemplate.buildNoSalesEmail({ date: yesterday }));
    return;
  }

  const categoryTotals = report.sumByCategory(yesterdayRecords);
  const monthRange = report.getPreviousMonthRange(refDate);
  const monthRecords = report.filterByRange(records, monthRange.start, monthRange.end);
  const categoryAverages = report.averageDailyByCategory(monthRecords, monthRange.daysInMonth);

  const email = emailTemplate.buildReportEmail({
    date: yesterday,
    categoryTotals,
    monthRange,
    categoryAverages,
  });

  await sendReportSafely(email);
}

async function sendReportSafely(email) {
  try {
    await mailer.sendReportEmail(email);
    console.log(`Sent email: ${email.subject}`);
  } catch (err) {
    console.error(`Failed to send report email: ${err.message}`);
    await safeSendAlert(`Report failed to send: ${err.message}`);
  }
}

async function safeSendAlert(message) {
  try {
    await mailer.sendAlertEmail(message);
  } catch (err) {
    console.error(`Failed to send alert email as well: ${err.message}`);
  }
}

module.exports = runReport;
