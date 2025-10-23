// server.js
const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");
const cors = require("cors");

const app = express();
const dbPath = path.join(__dirname, "User.db");
let db = null;

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

// Connect to SQLite database
const connectDBServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      );
    `);

    app.listen(5000, () => {
      console.log("✅ Server running at http://localhost:5000");
    });
    console.log("✅ Connected to SQLite Database");
  } catch (e) {
    console.log(`❌ DB Error: ${e.message}`);
    process.exit(1);
  }
};

connectDBServer();

// ------------------ ROUTES ------------------

// View all users (for testing)
app.get("/users", async (req, res) => {
  try {
    const users = await db.all("SELECT id, username, password FROM users");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Register user (plain password)
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required!" });
  }

  try {
    await db.run("INSERT INTO users (username, password) VALUES (?, ?)", [
      username,
      password,
    ]);
    res.json({ message: "User registered successfully!" });
  } catch (err) {
    if (err.message.includes("UNIQUE constraint failed")) {
      res.status(400).json({ message: "Username already exists!" });
    } else {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  }
});

// Login user (plain password check)
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required!" });
  }

  try {
    const user = await db.get(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    if (!user) {
      return res.status(401).json({ message: "Invalid username or password!" });
    }

    res.json({ message: "Login successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
