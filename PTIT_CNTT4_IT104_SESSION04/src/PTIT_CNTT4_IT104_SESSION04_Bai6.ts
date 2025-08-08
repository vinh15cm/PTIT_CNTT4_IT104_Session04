// dinh nghia kieu du lieu product
type Product={
    id:string;
    name:string;
    price:number;
    category:{
        id:string;
        name:string;
    };
    discount?:number;
}
// ham tinh gia giam sau
const getFinalPrice =(product :Product):number=>{
if(product.discount&& product.discount>0){
    return product.price =(product.price*product.discount)/100;
}
return product.price
}
// ham in thong tin san pham
const printProductInfo=(product:Product):void=>{
    const finalPrice = getFinalPrice(product);
    console.log(`Ten :${product.name}`);
    console.log(`Gia goc: ${product.price.toLocaleString()}VND`);
    console.log(`Gia sau khi giam:${finalPrice.toLocaleString()}VND`);
    console.log(`Danh muc:${product.category.name}`);
}
const listProduct:Product[]=[
    {
        id:"P001",
        name:"Ao so mi",
        price:300000,
        category:{id:"C01",name:"Thoi trang nam"},
        discount:20,
    },
    {
        id:"P002",
        name:"Quan jeans",
        price:500000,
        category:{id:"C01",name:"Thoi trang nam"},
        
    },
    {
        id:"P003",
        name:"Giay sneaker",
        price:800000,
        category:{id:"C02",name:"Giay dep"},
        discount:10,
    },
]
listProduct.forEach(printProductInfo)