const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// Mock transactions storage
const transactions = new Map();

// Initial transactions
const initialTransactions = [
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    productName: "Fresh Tomatoes",
    quantity: 50,
    unit: "kg",
    amount: 1500,
    status: "paid",
    paymentMethod: "UPI",
    buyerName: "Retailer Store",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    productName: "Organic Spinach",
    quantity: 20,
    unit: "bunch",
    amount: 300,
    status: "pending",
    paymentMethod: "Cash",
    buyerName: "Market Vendor",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    productName: "Green Chilies",
    quantity: 5,
    unit: "kg",
    amount: 400,
    status: "paid",
    paymentMethod: "Bank Transfer",
    buyerName: "Restaurant Chain",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
];

initialTransactions.forEach((t) => transactions.set(t.id, t));

// Get all transactions
router.get("/", (req, res) => {
  const allTransactions = Array.from(transactions.values()).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(allTransactions);
});

// Get farmer's transactions
router.get("/farmer/:phone", (req, res) => {
  const { phone } = req.params;
  const farmerTransactions = Array.from(transactions.values())
    .filter((t) => t.farmerPhone === phone)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json(farmerTransactions);
});

// Get transaction summary
router.get("/farmer/:phone/summary", (req, res) => {
  const { phone } = req.params;
  const farmerTransactions = Array.from(transactions.values()).filter(
    (t) => t.farmerPhone === phone
  );

  const summary = {
    totalTransactions: farmerTransactions.length,
    totalEarnings: farmerTransactions.reduce((sum, t) => sum + t.amount, 0),
    paidTransactions: farmerTransactions.filter((t) => t.status === "paid")
      .length,
    pendingTransactions: farmerTransactions.filter((t) => t.status === "pending")
      .length,
  };

  res.json(summary);
});

// Create transaction
router.post("/", (req, res) => {
  const {
    farmerPhone,
    productName,
    quantity,
    unit,
    amount,
    paymentMethod,
    buyerName,
  } = req.body;

  if (!farmerPhone || !productName || !quantity || !amount) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newTransaction = {
    id: uuidv4(),
    farmerPhone,
    productName,
    quantity: Number(quantity),
    unit: unit || "kg",
    amount: Number(amount),
    status: "pending",
    paymentMethod: paymentMethod || "UPI",
    buyerName: buyerName || "Unknown",
    createdAt: new Date(),
  };

  transactions.set(newTransaction.id, newTransaction);

  res.status(201).json({
    success: true,
    message: "Transaction created successfully",
    transaction: newTransaction,
  });
});

// Update transaction status
router.patch("/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const transaction = transactions.get(id);
  if (!transaction) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  transaction.status = status;
  transactions.set(id, transaction);

  res.json({
    success: true,
    message: "Transaction status updated",
    transaction,
  });
});

module.exports = router;
