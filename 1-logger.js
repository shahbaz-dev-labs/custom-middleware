import express from "express";
import { logger } from "./middleware/logger.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(logger); // Registered first so that every request is logged

app.get("/", (req, res) => {
  res.json({ message: "Hello! Check the terminal for the log" });
});

// Delayed by 1 second on purpose, to show the duration in the log
app.get("/slow", (req, res) => {
  setTimeout(() => res.json({ message: "Slow response" }), 1000);
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Logger server: http://localhost:${PORT}`);
});
