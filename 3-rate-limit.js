import express from "express";
import { rateLimiter } from "./middleware/rate-limiter.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

// No limit
app.get("/free", (req, res) => {
  res.json({ message: "No limit here" });
});

// 5 requests per 30 seconds
app.get("/limited", rateLimiter({ limit: 5, windowMs: 30_000 }), (req, res) => {
  res.json({ message: "Request accepted", remaining: Number(res.get("X-RateLimit-Remaining")) });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Rate limit server: http://localhost:${PORT}`);
});
