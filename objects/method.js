let car ={
    brand: "Toyota",
    model: "Fortuner",
    price: 3500000,

        showDetails(){
            console.log("Car brand is", this.brand);
            console.log("model name is", this.model);
            console.log("price is", this.price);
        }
};
car.showDetails();
