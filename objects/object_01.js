let laptop = {

    brand: "Acer",
    processor: "Intel i5",
    ram: "16GB",
    price: 50000
};
console.log("complete object is", laptop);
console.log("laptop brans is", laptop.brand);
console.log("Ram is", laptop["ram"]);
laptop.price = 55000;
laptop.color = "silver";
console.log("updated object is", laptop);
