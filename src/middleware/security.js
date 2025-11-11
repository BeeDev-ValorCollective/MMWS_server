// Summary:
// Centralized security middleware for the Express app.
// - Adds secure HTTP headers via Helmet (tuned for cross-origin assets).
// - Applies CORS with a dynamic origin allow-list from env.
// - Enables simple rate limiting to reduce spam/abuse against the contact endpoint.

import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

export const security = {
  helmet: helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: env.nodeEnv === "production" ? undefined : false,
    crossOriginEmbedderPolicy: env.nodeEnv === "production" ? undefined : false,
  }),

  cors: cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);

      if (env.corsOrigins.includes(origin)) return cb(null, true);

      if (
        env.nodeEnv !== "production" &&
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        return cb(null, true);
      }

      return cb(new Error(`CORS: Origin not allowed -> ${origin}`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
    optionsSuccessStatus: 204,
  }),

  limiter: rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many requests, please try again later." },
  }),

  preflight: (req, res, next) => {
    if (req.method === "OPTIONS") return res.sendStatus(204);
    next();
  },
};
