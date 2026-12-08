let car ={
    brand: "Toyota",
    model: "Fortuner",
    price: 3500000,

        showDetails(){
            console.log("Car brand is", this.brand);//this-->refers to the current object that calls the method
            console.log("model name is", this.model);
            console.log("price is", this.price);
        }
};
car.showDetails();//calls the method
