console.log("🚀 Code đang chạy...");
// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2
let products = [
  new Product(1, "Mouse", 20, 10, "Accessories", true),
  new Product(2, "Keyboard", 35, 5, "Accessories", true),
  new Product(3, "Monitor", 150, 0, "Electronics", false),
  new Product(4, "Laptop", 800, 3, "Electronics", true),
  new Product(5, "USB Cable", 10, 20, "Accessories", true)
];

// Câu 3
let namePriceList = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", namePriceList);

// Câu 4
let inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

// Câu 5
let hasExpensiveProduct = products.some(p => p.price > 30);
console.log("Câu 5:", hasExpensiveProduct);

// Câu 6
let accessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log("Câu 6:", accessoriesAvailable);

// Câu 7
let totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
console.log("Câu 7:", totalValue);

// Câu 8
console.log("Câu 8:");
for (let p of products) {
  let status = p.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${p.name} - ${p.category} - ${status}`);
}

// Câu 9
console.log("Câu 9:");
for (let key in products[0]) {
  console.log(key, ":", products[0][key]);
}

// Câu 10
let sellingProducts = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);
console.log("Câu 10:", sellingProducts);
