function getTotalPrice(purchase) {
    return purchase.details.reduce(function (sum, entry) {
        return sum + entry.productData.unitPrice * entry.amount;
    }, 0);
}
function showOrder(purchase) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(purchase.code));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(purchase.buyer));
    console.log("Sản phẩm:");
    purchase.details.forEach(function (entry) {
        var subPrice = entry.productData.unitPrice * entry.amount;
        console.log("- ".concat(entry.productData.productName, " \u00D7 ").concat(entry.amount, " \u2192 ").concat(subPrice.toLocaleString(), " VND"));
    });
    var finalTotal = getTotalPrice(purchase);
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(finalTotal.toLocaleString(), " VND"));
    if (purchase.remark) {
        console.log("Ghi ch\u00FA: ".concat(purchase.remark));
    }
}
var itemShirt = { productId: "SP001", productName: "Áo sơ mi", unitPrice: 250000 };
var itemTrousers = { productId: "SP002", productName: "Quần tây", unitPrice: 400000 };
var myPurchase = {
    code: "DH001",
    buyer: "Nguyễn Văn A",
    details: [
        { productData: itemShirt, amount: 2 },
        { productData: itemTrousers, amount: 1 }
    ],
    remark: "Giao sau 18h"
};
showOrder(myPurchase);
