// All three together. The order matters:
//   logger  -> first, so blocked requests are logged too
//   limiter -> before auth, to slow down token guessing
//   auth    -> last, right before the routes

import express from "express";
import { logger } from "./middleware/logger.js";
import { rateLimiter } from "./middleware/rate-limiter.js";
import { requireLogin, requireRole } from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(logger);
app.use("/api", rateLimiter({ limit: 10, windowMs: 30_000 }));
app.use("/api", requireLogin); // Everything under /api requires login

app.get("/", (req, res) => {
  res.json({ message: "This route is outside /api, so it is open" });
});

app.get("/api/profile", (req, res) => {
  res.json({ name: req.user.name, role: req.user.role });
});

app.get("/api/admin", requireRole("admin"), (req, res) => {
  res.json({ message: `Hello admin ${req.user.name}` });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Combined server: http://localhost:${PORT}`);
});
