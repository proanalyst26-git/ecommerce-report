function toDateStr(year, monthIndex, day) {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function getPreviousDate(refDate = new Date()) {
  const utcDate = new Date(Date.UTC(refDate.getFullYear(), refDate.getMonth(), refDate.getDate()));
  utcDate.setUTCDate(utcDate.getUTCDate() - 1);
  return toDateStr(utcDate.getUTCFullYear(), utcDate.getUTCMonth(), utcDate.getUTCDate());
}

function getPreviousMonthRange(refDate = new Date()) {
  const prevMonth = new Date(Date.UTC(refDate.getFullYear(), refDate.getMonth() - 1, 1));
  const year = prevMonth.getUTCFullYear();
  const monthIndex = prevMonth.getUTCMonth();
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  return {
    start: toDateStr(year, monthIndex, 1),
    end: toDateStr(year, monthIndex, daysInMonth),
    daysInMonth,
  };
}

function filterByDate(records, dateStr) {
  return records.filter((r) => r.date === dateStr);
}

function filterByRange(records, start, end) {
  return records.filter((r) => r.date >= start && r.date <= end);
}

function sumByCategory(records) {
  const totals = {};
  for (const r of records) {
    if (!totals[r.category]) {
      totals[r.category] = { amount: 0, quantity: 0 };
    }
    totals[r.category].amount += r.amount;
    totals[r.category].quantity += r.quantity;
  }
  return totals;
}

function averageDailyByCategory(records, daysInMonth) {
  const totals = sumByCategory(records);
  const averages = {};
  for (const category of Object.keys(totals)) {
    averages[category] = totals[category].amount / daysInMonth;
  }
  return averages;
}

module.exports = {
  getPreviousDate,
  getPreviousMonthRange,
  filterByDate,
  filterByRange,
  sumByCategory,
  averageDailyByCategory,
};
