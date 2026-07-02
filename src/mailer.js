const nodemailer = require("nodemailer");
const config = require("./config");

const transporter = nodemailer.createTransport(config.smtp);

function sendReportEmail({ subject, text, html }) {
  return transporter.sendMail({
    from: config.emailFrom,
    to: config.emailTo,
    subject,
    text,
    html,
  });
}

function sendAlertEmail(message) {
  return transporter.sendMail({
    from: config.emailFrom,
    to: config.emailTo,
    subject: "ALERT: Ecommerce Daily Sales Report Failed",
    text: message,
  });
}

module.exports = { sendReportEmail, sendAlertEmail };
