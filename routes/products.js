const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// Mock products storage
const products = new Map();

// Initial products
const initialProducts = [
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    name: "Fresh Tomatoes",
    quantity: 50,
    unit: "kg",
    price: 30,
    status: "active",
    image: "/fresh-red-tomatoes.jpg",
    createdAt: new Date(),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    name: "Organic Spinach",
    quantity: 20,
    unit: "bunch",
    price: 15,
    status: "active",
    image: "/fresh-green-spinach.jpg",
    createdAt: new Date(),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    name: "Green Chilies",
    quantity: 10,
    unit: "kg",
    price: 80,
    status: "active",
    image: "/green-chili-peppers.jpg",
    createdAt: new Date(),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    name: "Potatoes",
    quantity: 100,
    unit: "kg",
    price: 25,
    status: "sold",
    image: "/fresh-potatoes.png",
    createdAt: new Date(),
  },
  {
    id: uuidv4(),
    farmerPhone: "9999999999",
    name: "Onions",
    quantity: 75,
    unit: "kg",
    price: 35,
    status: "active",
    image: "/fresh-onions.png",
    createdAt: new Date(),
  },
];

initialProducts.forEach((p) => products.set(p.id, p));

// Get all products
router.get("/", (req, res) => {
  const allProducts = Array.from(products.values());
  res.json(allProducts);
});

// Get farmer's products
router.get("/farmer/:phone", (req, res) => {
  const { phone } = req.params;
  const farmerProducts = Array.from(products.values()).filter(
    (p) => p.farmerPhone === phone
  );
  res.json(farmerProducts);
});

// Get single product
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const product = products.get(id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

// Create product
router.post("/", (req, res) => {
  const { farmerPhone, name, quantity, unit, price, image, upiLink } = req.body;

  if (!farmerPhone || !name || !quantity || !unit || !price) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newProduct = {
    id: uuidv4(),
    farmerPhone,
    name,
    quantity: Number(quantity),
    unit,
    price: Number(price),
    status: "active",
    image: image || "/placeholder.jpg",
    upiLink: upiLink || null,
    createdAt: new Date(),
  };

  products.set(newProduct.id, newProduct);

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product: newProduct,
  });
});

// Update product
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, quantity, unit, price, status, image, upiLink } = req.body;

  const product = products.get(id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const updatedProduct = {
    ...product,
    name: name || product.name,
    quantity: quantity !== undefined ? Number(quantity) : product.quantity,
    unit: unit || product.unit,
    price: price !== undefined ? Number(price) : product.price,
    status: status || product.status,
    image: image || product.image,
    upiLink: upiLink !== undefined ? upiLink : product.upiLink,
    unit: unit || product.unit,
    price: price !== undefined ? Number(price) : product.price,
    status: status || product.status,
    image: image || product.image,
  };

  products.set(id, updatedProduct);

  res.json({
    success: true,
    message: "Product updated successfully",
    product: updatedProduct,
  });
});

// Delete product
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  if (!products.has(id)) {
    return res.status(404).json({ error: "Product not found" });
  }

  products.delete(id);

  res.json({
    success: true,
    message: "Product deleted successfully",
  });
});

// Toggle product status
router.patch("/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const product = products.get(id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  product.status = status || (product.status === "active" ? "sold" : "active");
  products.set(id, product);

  res.json({
    success: true,
    message: "Product status updated",
    product,
  });
});

module.exports = router;
