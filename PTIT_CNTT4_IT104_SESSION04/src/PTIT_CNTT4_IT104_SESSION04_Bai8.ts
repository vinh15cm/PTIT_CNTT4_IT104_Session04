type ProductInfo = {
    readonly productId: string;
    productName: string;
    unitPrice: number;
};

type PurchaseItem = {
    productData: ProductInfo;
    amount: number;
};

type PurchaseOrder = {
    code: string;
    buyer: string;
    details: PurchaseItem[];
    remark?: string;
};

function getTotalPrice(purchase: PurchaseOrder): number {
    return purchase.details.reduce((sum, entry) => {
        return sum + entry.productData.unitPrice * entry.amount;
    }, 0);
}

function showOrder(purchase: PurchaseOrder): void {
    console.log(`Đơn hàng: #${purchase.code}`);
    console.log(`Khách hàng: ${purchase.buyer}`);
    console.log("Sản phẩm:");
    purchase.details.forEach(entry => {
        const subPrice = entry.productData.unitPrice * entry.amount;
        console.log(`- ${entry.productData.productName} × ${entry.amount} → ${subPrice.toLocaleString()} VND`);
    });
    const finalTotal = getTotalPrice(purchase);
    console.log(`Tổng cộng: ${finalTotal.toLocaleString()} VND`);
    if (purchase.remark) {
        console.log(`Ghi chú: ${purchase.remark}`);
    }
}

const itemShirt: ProductInfo = { productId: "SP001", productName: "Áo sơ mi", unitPrice: 250000 };
const itemTrousers: ProductInfo = { productId: "SP002", productName: "Quần tây", unitPrice: 400000 };

const myPurchase: PurchaseOrder = {
    code: "DH001",
    buyer: "Nguyễn Văn A",
    details: [
        { productData: itemShirt, amount: 2 },
        { productData: itemTrousers, amount: 1 }
    ],
    remark: "Giao sau 18h"
};

showOrder(myPurchase);
