const menu = require("../data/menuData");

// GET all categories + items
const getMenu = (req, res) => {
  res.json(menu);
};

// GET a single category by ID
const getCategory = (req, res) => {
    
  const categoryId = req.params.categoryId.toString();
  const category = menu.find(c => c.id.toString() === categoryId);
  if (!category) return res.status(404).json({ message: "Category not found" });
  res.json(category);
};

// GET a single menu item by item ID
const getMenuItem = (req, res) => {
   
  const itemId = req.params.itemId.toString();
  for (const category of menu) {
    const item = category.items.find(i => i.id.toString() === itemId);
    if (item) return res.json(item);
  }
  res.status(404).json({ message: "Menu item not found" });
};

// POST new item to a category
const createMenuItem = (req, res) => {
   
  const { categoryId, title, description, price, imgUrl } = req.body;
  const category = menu.find(c => c.id.toString() === categoryId.toString());
  if (!category) return res.status(404).json({ message: "Category not found" });

  const newItem = {
    id: String(Date.now()), // unique ID
    title,
    description,
    price,
    imgUrl: imgUrl || "",
    currency: "ETB"
  };

  category.items.push(newItem);
  res.status(201).json(newItem);
};

// PUT update an existing item
const updateMenuItem = (req, res) => {
    
  const id = req.params.id.toString();
  let foundItem = null;

  for (const category of menu) {
    const item = category.items.find(i => i.id.toString() === id);
    if (item) {
      foundItem = item;
      break;
    }
  }

  if (!foundItem) return res.status(404).json({ message: "Item not found" });

  const { title, price, description, imgUrl } = req.body;
  if (title) foundItem.title = title;
  if (price) foundItem.price = price;
  if (description) foundItem.description = description;
  if (imgUrl) foundItem.imgUrl = imgUrl;

  res.json(foundItem);
};

module.exports = { getMenu, getCategory, getMenuItem, createMenuItem, updateMenuItem };
