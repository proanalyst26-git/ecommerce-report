function formatCurrency(n) {
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function buildReportEmail({ date, categoryTotals, monthRange, categoryAverages }) {
  const categories = Object.keys(categoryTotals);

  const dailyRows = categories
    .map((c) => `${c}: amount ${formatCurrency(categoryTotals[c].amount)}, quantity ${categoryTotals[c].quantity}`)
    .join("\n");

  const avgCategories = Object.keys(categoryAverages);
  const avgRows = avgCategories
    .map((c) => `${c}: avg daily amount ${formatCurrency(categoryAverages[c])}`)
    .join("\n") || "(no sales recorded that month)";

  const text = `Daily Sales Report for ${date}\n\nCategory-wise sales:\n${dailyRows}\n\nMonthly average sales (${monthRange.start} to ${monthRange.end}):\n${avgRows}`;

  const dailyHtmlRows = categories
    .map(
      (c) =>
        `<tr><td>${c}</td><td>${formatCurrency(categoryTotals[c].amount)}</td><td>${categoryTotals[c].quantity}</td></tr>`
    )
    .join("");

  const avgHtmlRows =
    avgCategories.map((c) => `<tr><td>${c}</td><td>${formatCurrency(categoryAverages[c])}</td></tr>`).join("") ||
    `<tr><td colspan="2">No sales recorded that month</td></tr>`;

  const html = `
    <h2>Daily Sales Report for ${date}</h2>
    <h3>Category-wise sales</h3>
    <table border="1" cellpadding="6" cellspacing="0">
      <tr><th>Category</th><th>Amount</th><th>Quantity</th></tr>
      ${dailyHtmlRows}
    </table>
    <h3>Monthly average sales (${monthRange.start} to ${monthRange.end})</h3>
    <table border="1" cellpadding="6" cellspacing="0">
      <tr><th>Category</th><th>Avg Daily Amount</th></tr>
      ${avgHtmlRows}
    </table>
  `;

  return { subject: `Daily Sales Report - ${date}`, text, html };
}

function buildNoSalesEmail({ date }) {
  const text = `No sales for today! No sales data found for ${date}.`;
  const html = `<p>No sales for today! No sales data found for <strong>${date}</strong>.</p>`;
  return { subject: `No Sales for ${date}`, text, html };
}

module.exports = { buildReportEmail, buildNoSalesEmail };
