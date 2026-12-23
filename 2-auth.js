import express from "express";
import { requireLogin, requireRole } from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

// No guard
app.get("/public", (req, res) => {
  res.json({ message: "Anyone can see this" });
});

// One guard: login required
app.get("/profile", requireLogin, (req, res) => {
  res.json({ message: `Hello ${req.user.name}`, role: req.user.role });
});

// Two guards, in order: login first, then role
app.get("/admin", requireLogin, requireRole("admin"), (req, res) => {
  res.json({ message: `Welcome to the admin panel, ${req.user.name}` });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Auth server: http://localhost:${PORT}`);
});
