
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
const products = [
    new Product(1, "Gạo ST25", 28000, 100, "Thực phẩm", true),
    new Product(2, "Nước mắm Phú Quốc", 45000, 50, "Thực phẩm", true),
    new Product(3, "Thịt bò Úc", 320000, 0, "Thực phẩm", true),
    new Product(4, "Sữa tươi Vinamilk", 32000, 200, "Đồ uống", true),
    new Product(5, "Bánh mì tươi", 15000, 0, "Thực phẩm", false),
    new Product(6, "Nước ngọt Coca-Cola", 12000, 180, "Đồ uống", true),
    new Product(7, "Bột giặt OMO", 185000, 40, "Gia dụng", true),
    new Product(8, "Nước rửa chén Sunlight", 52000, 60, "Gia dụng", true),
    new Product(9, "Khăn mặt cotton", 35000, 90, "Gia dụng", true),
    new Product(10, "Dầu gội thảo dược", 98000, 30, "Chăm sóc cá nhân", true)
];
// Câu 3
const nameAndPriceList = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log("Câu 3:", nameAndPriceList);
// Câu 4
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);
// Câu 5
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct ? "Có sản phẩm trên 30tr" : "Không có");
// Câu 6
const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);
// Câu 7
const totalInventoryValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log("Câu 7 - Tổng giá trị kho:", totalInventoryValue.toLocaleString(), "VND");
// Câu 8
console.log("Câu 8:");
for (const p of products) {
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${p.name} - ${p.category} - ${status}`);
}
// Câu 9
console.log("Câu 9 (Thông tin sản phẩm đầu tiên):");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}
// Câu 10
const availableNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log("Câu 10 - DS sản phẩm đang bán & còn hàng:", availableNames);