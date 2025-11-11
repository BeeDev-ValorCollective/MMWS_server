// Summary:
// Email content builder for contact messages.
// - Generates subject, plain-text, and HTML markup for a consistent brand look.
// - Accepts form fields and returns a ready-to-send message payload.
// - Keeps presentation (HTML) separate from send logic.

export function buildContactEmail({ userName, contact, message }) {
  const safeName = userName?.toString().trim() || "Unknown";
  const safeContact = contact?.toString().trim() || "Unknown";
  const safeMessage = message?.toString().trim() || "";

  const text = `
New website contact

Name: ${safeName}
Email: ${safeContact}

Message:
${safeMessage}
`.trim();

  const html = `
  <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;color:#111">
    <h2 style="margin:0 0 12px;font-size:18px;">New website contact</h2>
    <p style="margin:0 0 8px;"><strong>Name:</strong> ${escapeHtml(
      safeName
    )}</p>
    <p style="margin:0 0 16px;"><strong>Email:</strong> ${escapeHtml(
      safeContact
    )}</p>
    <div style="padding:12px;border:1px solid #e2e2e2;border-radius:6px;background:#fafafa;white-space:pre-wrap;">
      ${escapeHtml(safeMessage)}
    </div>
  </div>
  `.trim();

  return { text, html };
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
