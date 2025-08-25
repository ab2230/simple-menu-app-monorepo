const express = require("express");
const {
  getMenu,
  getCategory,
  getMenuItem,
  createMenuItem,
  updateMenuItem
} = require("../controllers/menuController");

const router = express.Router();

// Get a single menu item (specific)
router.get("/item/:itemId", getMenuItem);

// Get a single category
router.get("/:categoryId", getCategory);

// Get all categories + items
router.get("/", getMenu);

// Add a new menu item
router.post("/", createMenuItem);

// Update a menu item
router.put("/:id", updateMenuItem);

module.exports = router;
