// Summary:
// Loads and validates environment variables for the server.
// - Reads values from process.env (.env via dotenv) and normalizes types.
// - Builds the mail transport config and CORS origin allow-list.
// - Exposes a single `env` object used across the app (port, nodeEnv, mail, cors).

import dotenv from "dotenv";

dotenv.config();

const bool = (v, d = false) =>
  typeof v === "string" ? v.toLowerCase() === "true" : d;

const num = (v, d) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

const required = (name, val) => {
  if (!val) {
    console.warn(`[env] Missing required env var: ${name}`);
  }
  return val;
};

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: num(process.env.PORT, 3001),

  corsOrigins: (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),

  mail: {
    transport: {
      host: required("SMTP_HOST", process.env.SMTP_HOST),
      port: num(process.env.SMTP_PORT, 587),
      secure: bool(process.env.SMTP_SECURE, false),
      auth: {
        user: required("SMTP_USER", process.env.SMTP_USER),
        pass: required("SMTP_PASS", process.env.SMTP_PASS),
      },
    },
    recipientEmail: required("RECIPIENT_EMAIL", process.env.RECIPIENT_EMAIL),
    fromName: process.env.MAIL_FROM_NAME || "Website",
    fromEmail:
      process.env.MAIL_FROM_EMAIL ||
      process.env.SMTP_USER ||
      "no-reply@example.com",
  },
};

if (env.nodeEnv !== "production") {
  const hasUser = !!env.mail.transport.auth.user;
  const hasPass = !!env.mail.transport.auth.pass;
  console.log(
    `[env] mail transport: host=${env.mail.transport.host} port=${env.mail.transport.port} secure=${env.mail.transport.secure} userSet=${hasUser} passSet=${hasPass}`
  );
}
