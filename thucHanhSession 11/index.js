let products = [
    {id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    {id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true},
    {id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false},
    {id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true},
    {id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true},
];


let displayProduct = () => {
    let pro = products.forEach((element) => {
            if(element.id === "P03"){
                console.log(`id: ${element.id} - Name: ${element.name} - Price: ${element.price} - Category: ${element.category} - InStock: ${element.inStock}`); 
            }
    });
    return pro;
}

displayProduct();


let priceSanPham = (products) => {
    let priceProduct = products.every((ele) => {
        return ele.price > 0;
    })

    if(priceProduct){
        console.log(("Du lieu bang gia hop le"));
        
    }else{
        console.log("Phat hien san pham chua cap nhap gia");
    }    
}

priceSanPham(products);



const catalogDisplay = (products) => {
    products.forEach((index) => {
        if(index.inStock === true){
            index.inStock = "còn hàng";
        }else{
            index.inStock = "Hết Hàng";
        }

        console.log(`${index.name} - Giá: ${index.price} | Trạng thái: ${index.inStock}`);
        
    });
}

catalogDisplay(products);



