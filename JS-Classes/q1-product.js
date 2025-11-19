class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  applyDiscount(percent) {
    if (percent <= 0 || percent >= 100) return;
    const factor = 1 - percent / 100;
    this.price = Number((this.price * factor).toFixed(2));
  }

  getDetails() {
    return `#${this.id} - ${this.name} | ${this.category} | 0${this.price.toFixed(2)}`;
  }
}

const products = [
  new Product(1, "Laptop", 65000, "Electronics"),
  new Product(2, "Headphones", 1800, "Electronics"),
  new Product(3, "Mouse", 750, "Accessories"),
  new Product(4, "Office Chair", 5200, "Furniture"),
  new Product(5, "Notebook", 120, "Stationery")
];

products[0].applyDiscount(10);
products[1].applyDiscount(5);

const premiumProducts = products.filter(product => product.price > 1000);

premiumProducts.forEach(product => {
  console.log(product.getDetails());
});
