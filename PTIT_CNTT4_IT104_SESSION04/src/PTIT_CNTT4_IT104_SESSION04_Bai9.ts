interface ProductInfo {
    readonly code: string;
    title: string;
    unitCost: number;
}

interface LineItem {
    goods: ProductInfo;
    qty: number;
    remark?: string;
}

interface Purchase {
    purchaseId: string;
    clientName: string;
    cart: LineItem[];
    shipAddress: string;
    paidStatus: boolean;
}

interface Bill {
    billNo: string;
    purchases: Purchase[];
    issueDate: Date;
}

function sumBill(bill: Bill): number {
    return bill.purchases.reduce((total, order) =>
        total + order.cart.reduce((sub, line) => sub + line.goods.unitCost * line.qty, 0), 0);
}

function listPendingPayments(bill: Bill): Purchase[] {
    return bill.purchases.filter(order => !order.paidStatus);
}

function displayBill(bill: Bill): void {
    console.log(`HOÁ ĐƠN: #${bill.billNo} - Ngày lập: ${bill.issueDate.toISOString().split("T")[0]}\n`);
    bill.purchases.forEach(order => {
        console.log(`ĐƠN HÀNG: #${order.purchaseId} - ${order.clientName}`);
        order.cart.forEach(line => {
            const lineTotal = line.goods.unitCost * line.qty;
            const noteStr = line.remark ? ` (ghi chú: ${line.remark})` : "";
            console.log(`- ${line.goods.title} × ${line.qty} → ${lineTotal.toLocaleString("vi-VN")} VND${noteStr}`);
        });
        const orderTotal = order.cart.reduce((sub, line) => sub + line.goods.unitCost * line.qty, 0);
        console.log(`\nTổng đơn: ${orderTotal.toLocaleString("vi-VN")} VND`);
        console.log(`Trạng thái: ${order.paidStatus ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}\n`);
    });
    console.log(`>> Tổng cộng hoá đơn: ${sumBill(bill).toLocaleString("vi-VN")} VND`);
}

const myBill: Bill = {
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
