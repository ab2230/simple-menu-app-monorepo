class Order {
  constructor(id, items, totalPrice, status = "pending") {
    this.id = id;
    this.items = items; // [{ itemId, quantity }]
    this.totalPrice = totalPrice;
    this.status = status; // e.g., "pending", "completed"
  }
}

module.exports = Order;
