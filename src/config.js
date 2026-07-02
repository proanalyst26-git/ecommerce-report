require("dotenv").config();

const REQUIRED_VARS = [
  "DATA_FILE_PATH",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "EMAIL_FROM",
  "EMAIL_TO",
];

const missing = REQUIRED_VARS.filter((key) => !process.env[key]);
if (missing.length > 0) {
  throw new Error(`Missing required .env vars: ${missing.join(", ")}`);
}

module.exports = {
  dataFilePath: process.env.DATA_FILE_PATH,
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },
  emailFrom: process.env.EMAIL_FROM,
  emailTo: process.env.EMAIL_TO,
};
