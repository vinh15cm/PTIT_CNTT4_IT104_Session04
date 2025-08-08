function sumBill(bill) {
    return bill.purchases.reduce(function (total, order) {
        return total + order.cart.reduce(function (sub, line) { return sub + line.goods.unitCost * line.qty; }, 0);
    }, 0);
}
function listPendingPayments(bill) {
    return bill.purchases.filter(function (order) { return !order.paidStatus; });
}
function displayBill(bill) {
    console.log("HO\u00C1 \u0110\u01A0N: #".concat(bill.billNo, " - Ng\u00E0y l\u1EADp: ").concat(bill.issueDate.toISOString().split("T")[0], "\n"));
    bill.purchases.forEach(function (order) {
        console.log("\u0110\u01A0N H\u00C0NG: #".concat(order.purchaseId, " - ").concat(order.clientName));
        order.cart.forEach(function (line) {
            var lineTotal = line.goods.unitCost * line.qty;
            var noteStr = line.remark ? " (ghi ch\u00FA: ".concat(line.remark, ")") : "";
            console.log("- ".concat(line.goods.title, " \u00D7 ").concat(line.qty, " \u2192 ").concat(lineTotal.toLocaleString("vi-VN"), " VND").concat(noteStr));
        });
        var orderTotal = order.cart.reduce(function (sub, line) { return sub + line.goods.unitCost * line.qty; }, 0);
        console.log("\nT\u1ED5ng \u0111\u01A1n: ".concat(orderTotal.toLocaleString("vi-VN"), " VND"));
        console.log("Tr\u1EA1ng th\u00E1i: ".concat(order.paidStatus ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN", "\n"));
    });
    console.log(">> T\u1ED5ng c\u1ED9ng ho\u00E1 \u0111\u01A1n: ".concat(sumBill(bill).toLocaleString("vi-VN"), " VND"));
}
var myBill = {
    billNo: "BILL001",
    issueDate: new Date("2024-05-14"),
    purchases: [
        {
            purchaseId: "PO001",
            clientName: "Nguyễn Văn A",
            shipAddress: "Hà Nội",
            paidStatus: true,
            cart: [
                { goods: { code: "G1", title: "Áo sơ mi", unitCost: 250000 }, qty: 2 },
                { goods: { code: "G2", title: "Quần jean", unitCost: 400000 }, qty: 1 }
            ]
        },
        {
            purchaseId: "PO002",
            clientName: "Trần Thị B",
            shipAddress: "Hà Nội",
            paidStatus: false,
            cart: [
                { goods: { code: "G3", title: "Váy hoa", unitCost: 700000 }, qty: 1, remark: "size M" }
            ]
        }
    ]
};
displayBill(myBill);
