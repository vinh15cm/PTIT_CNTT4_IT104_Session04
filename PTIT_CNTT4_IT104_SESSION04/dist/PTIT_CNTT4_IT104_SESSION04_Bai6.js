// ham tinh gia giam sau
var getFinalPrice = function (product) {
    if (product.discount && product.discount > 0) {
        return product.price = (product.price * product.discount) / 100;
    }
    return product.price;
};
// ham in thong tin san pham
var printProductInfo = function (product) {
    var finalPrice = getFinalPrice(product);
    console.log("Ten :".concat(product.name));
    console.log("Gia goc: ".concat(product.price.toLocaleString(), "VND"));
    console.log("Gia sau khi giam:".concat(finalPrice.toLocaleString(), "VND"));
    console.log("Danh muc:".concat(product.category.name));
};
var listProduct = [
    {
        id: "P001",
        name: "Ao so mi",
        price: 300000,
        category: { id: "C01", name: "Thoi trang nam" },
        discount: 20,
    },
    {
        id: "P002",
        name: "Quan jeans",
        price: 500000,
        category: { id: "C01", name: "Thoi trang nam" },
    },
    {
        id: "P003",
        name: "Giay sneaker",
        price: 800000,
        category: { id: "C02", name: "Giay dep" },
        discount: 10,
    },
];
listProduct.forEach(printProductInfo);
