// Summary:
// Nodemailer transport + email send helpers.
// - Creates and verifies SMTP transport using env config.
// - Exposes `sendContactEmail` to send both the admin copy and (optionally) user copy.
// - Central place to log/handle transport errors and adjust mail settings.

import nodemailer from "nodemailer";
import { env } from "../config/env.js";

export const transporter = nodemailer.createTransport(env.mail.transport);

export async function verifyTransport() {
  try {
    await transporter.verify();
    console.log("[mailer] SMTP connection verified");
    return true;
  } catch (err) {
    console.error("[mailer] SMTP verify failed:", err?.message || err);
    return false;
  }
}

export async function sendContactEmail({
  userName,
  contact,
  message,
  subject,
}) {
  const fromName = env.mail.fromName || "Website";
  const smtpUser = env.mail.transport?.auth?.user;
  const to = env.mail.recipientEmail;

  if (!smtpUser) throw new Error("SMTP auth user is missing in configuration.");
  if (!to) throw new Error("Recipient email is not configured.");

  const safeSubject = subject || "Website Contact";
  const safeUser = userName || "Anonymous";
  const safeContact = contact || "N/A";
  const safeMsg = message || "";

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.5;color:#222">
      <h2 style="margin:0 0 12px">${safeSubject}</h2>
      <p><strong>From:</strong> ${safeUser}</p>
      <p><strong>Contact:</strong> ${safeContact}</p>
      <hr style="border:none;border-top:1px solid #ddd;margin:12px 0" />
      <p style="white-space:pre-wrap">${safeMsg}</p>
    </div>
  `;

  const mailOptions = {
    from: `"${fromName}" <${smtpUser}>`,
    to,
    subject: safeSubject,
    text: `From: ${safeUser}\nContact: ${safeContact}\n\n${safeMsg}`,
    html,
    replyTo: contact || smtpUser,
  };

  return transporter.sendMail(mailOptions);
}
