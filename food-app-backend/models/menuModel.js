class MenuItem {
  constructor(id, name, description, price, currency = "ETB", imageUrl = "") {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.currency = currency;
    this.imageUrl = imageUrl; 
  }
}class MenuItem {
  constructor(id, title, description, price, currency = "ETB", imgUrl = "") {
    this.id = id;
    this.title = title;
    this.description = description;
    this.price = price;
    this.currency = currency;
    this.imgUrl = imgUrl;
  }
}

class Category {
  constructor(id, title, items = []) {
    this.id = id;
    this.title = title;
    this.items = items; // array of MenuItems
  }
}

module.exports = { MenuItem, Category };


module.exports = MenuItem;
