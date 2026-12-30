// path: src/lib/mailer.js
import nodemailer from 'nodemailer';

const port = Number(process.env.SMTP_PORT || 587);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export function sendMail({ to, subject, html }) {
  return transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, html });
}