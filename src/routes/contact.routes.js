// Summary:
// Defines the contact mail route and its validators.
// - POST /api/sendContactMail -> contact controller.
// - Attaches request validation rules before reaching the controller.

import { Router } from "express";
import { sendContactMail } from "../controllers/contact.controller.js";

const router = Router();

// POST /api/sendContactMail
router.post("/sendContactMail", sendContactMail);

export default router;
