// Summary:
// Express application bootstrap.
// - Wires up security middleware, JSON parsing, and routes.
// - Adds 404 and error handlers with safe responses.
// - Starts the HTTP server and verifies mail transport on boot (in dev).

import express from "express";
import { env } from "./config/env.js";
import { security } from "./middleware/security.js";
import routes from "./routes/index.js";
import { verifyTransport } from "./services/mailer.js";

const app = express();

// Security & parsing
app.use(security.helmet);
app.use(security.cors);
app.use(security.limiter);
app.use(express.json({ limit: "200kb" }));

// Routes
app.use(routes);

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

app.listen(env.port, () => {
  console.log(
    `mmws_server running on http://localhost:${env.port} (${env.nodeEnv})`
  );

  verifyTransport();
});
