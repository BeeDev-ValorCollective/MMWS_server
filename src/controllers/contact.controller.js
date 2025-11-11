// Summary:
// Handles the contact form POST request (`/api/sendContactMail`).
// - Validates payload (name, contact/email, subject/message) with express-validator.
// - Formats a friendly HTML email and delegates send to the mailer service.
// - Returns a consistent JSON success/error message for the client UI.

import { body, validationResult } from "express-validator";
import { sendContactEmail } from "../services/mailer.js";

export const sendContactMail = [
  body("userName").trim().isLength({ min: 1 }).withMessage("Name is required."),
  body("contact").isEmail().withMessage("Valid email is required."),
  body("message")
    .trim()
    .isLength({ min: 1 })
    .withMessage("Message is required."),
  body("subject").optional().isString().isLength({ min: 1 }),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ message: errors.array()[0]?.msg || "Invalid input." });
    }

    const { userName, contact, message, subject } = req.body;

    try {
      await sendContactEmail({
        userName,
        contact,
        message,
        subject: subject || "Website Contact",
      });

      return res
        .status(200)
        .json({ message: "Thanks! Your message was sent successfully." });
    } catch (err) {
      console.error("[sendContactMail] error:", err);
      return res.status(500).json({
        message:
          "We’re sorry—something went wrong sending your message. Please try again later.",
      });
    }
  },
];
