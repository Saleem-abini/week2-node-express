
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// JSON parsing
app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Serve static HTML page
app.use(express.static(path.join(__dirname, "public")));

// GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim()
  ) {
    return res.status(400).json({
      error: "Both name and email are required."
    });
  }

  res.status(201).json({
    message: `Hello, ${name.trim()}!`,
    email: email.trim()
  });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

// Handle invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({
      error: "Invalid JSON body."
    });
  }
  next(err);
});

// General error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: "Internal server error."
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
