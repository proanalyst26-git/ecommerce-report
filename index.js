const cron = require("node-cron");
require("./src/config");
const runReport = require("./src/runReport");

if (process.argv.includes("--now")) {
  runReport().catch((err) => console.error("Unexpected error running report:", err));
} else {
  cron.schedule("0 8 * * *", () => {
    runReport().catch((err) => console.error("Unexpected error running report:", err));
  });
  console.log("Ecommerce daily sales report scheduler started (runs at 08:00 local time).");
}
