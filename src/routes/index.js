// Summary:
// Root router that mounts all feature routers.
// - Aggregates `/api` routes (currently: contact)
// - Keeps the server entrypoint clean and scalable for future endpoints.

import { Router } from "express";
import contactRoutes from "./contact.routes.js";

const router = Router();

// Route base: /api
router.use("/api", contactRoutes);

export default router;
