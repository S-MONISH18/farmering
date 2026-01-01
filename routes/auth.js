const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// Mock user storage
const users = new Map();

// Add demo user for testing
users.set("9876543210", {
  id: uuidv4(),
  phone: "9876543210",
  name: "Demo Farmer",
  email: "demo@farmer.com",
  password: "demo123",
  createdAt: new Date(),
});

console.log("✅ Demo user loaded: Phone: 9876543210, Password: demo123");

// Login with phone and password
router.post("/login", (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ error: "Phone and password required" });
  }

  if (phone.length !== 10) {
    return res.status(400).json({ error: "Invalid phone number" });
  }

  // Check if user exists
  const user = users.get(phone);
  if (!user) {
    return res.status(404).json({ error: "User not found. Please sign up first." });
  }

  // Verify password (in production, use bcrypt)
  if (user.password !== password) {
    return res.status(401).json({ error: "Invalid password" });
  }

  const token = "mock-token-" + uuidv4();

  console.log(`✅ User logged in: ${phone}`);

  res.json({
    success: true,
    message: "Login successful",
    token,
    user: {
      id: user.id,
      phone: user.phone,
      name: user.name,
      email: user.email || null,
    },
  });
});

// Sign up
router.post("/signup", (req, res) => {
  const { phone, name, email, password } = req.body;

  if (!phone || !name || !password) {
    return res.status(400).json({ error: "Phone, name, and password required" });
  }

  if (phone.length !== 10) {
    return res.status(400).json({ error: "Invalid phone number" });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  if (users.has(phone)) {
    return res.status(400).json({ error: "User already exists" });
  }

  const newUser = {
    id: uuidv4(),
    phone,
    name,
    email: email || null,
    password, // In production, use bcrypt to hash this
    createdAt: new Date(),
  };

  users.set(phone, newUser);

  console.log(`✅ New user signed up: ${phone}`);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    user: {
      id: newUser.id,
      phone: newUser.phone,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

// Get user profile
router.get("/profile/:phone", (req, res) => {
  const { phone } = req.params;
  const user = users.get(phone);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
