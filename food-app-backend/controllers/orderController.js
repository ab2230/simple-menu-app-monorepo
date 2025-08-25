const menu = require("../data/menuData");

let orders = [];
let orderId = 1;

// find menu item by ID in nested categories
const findMenuItem = (id) => {
  const strId = String(id);
  for (const category of menu) {
    const item = category.items.find(i => String(i.id) === strId);
    if (item) return item;
  }
  return null;
};

// Create a new order
exports.createOrder = (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Provide at least one item in the order." });
    }

    const orderItems = items.map(i => {
      const menuItem = findMenuItem(i.id);
      if (!menuItem) throw new Error(`Item with id ${i.id} not found`);
      if (!i.quantity || i.quantity < 1) throw new Error(`Invalid quantity for item id ${i.id}`);

      return {
        id: menuItem.id,
        title: menuItem.title,
        price: menuItem.price,
        currency: menuItem.currency || "ETB",
        quantity: i.quantity,
        subtotal: i.quantity * menuItem.price
      };
    });

    const total = orderItems.reduce((sum, i) => sum + i.subtotal, 0);

    const order = {
      id: String(orderId++),
      items: orderItems,
      total,
      currency: "ETB",
      status: "Pending"
    };

    orders.push(order);

    return res.status(201).json(order);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: err.message });
  }
};

// Get an order by ID
exports.getOrder = (req, res) => {
  const id = String(req.params.id);
  const order = orders.find(o => String(o.id) === id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  return res.json(order);
};
