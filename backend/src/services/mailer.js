import nodemailer from 'nodemailer';
import { config } from '../config.js';

let transporter = null;

function getTransporter() {
  if (!config.smtp.host) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: config.smtp.user
        ? { user: config.smtp.user, pass: config.smtp.pass }
        : undefined,
    });
  }
  return transporter;
}

export async function sendAlertEmail({ subject, lines }) {
  const text = lines.filter(Boolean).join('\n');
  const mail = getTransporter();

  if (!mail) {
    console.log(`[mail:dev-fallback] To: ${config.smtp.alertTo} | Subject: ${subject}`);
    return { sent: false, fallback: true };
  }

  try {
    await mail.sendMail({
      from: config.smtp.from,
      to: config.smtp.alertTo,
      subject,
      text,
    });
    return { sent: true, fallback: false };
  } catch (err) {
    console.error('[mail] Failed to send alert email:', err.message);
    return { sent: false, error: err.message };
  }
}
