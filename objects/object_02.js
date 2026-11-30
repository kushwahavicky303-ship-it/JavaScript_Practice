let employee ={
    name: "Rahul",
    salary: 30000,
    address:{
        city: "Delhi",
        state: "Delhi",
        pincode: 110001
    }
};
console.log(employee.name);
console.log(employee.address.city);
console.log(employee.address.pincode);
employee.address.city = "Noida";
console.log(employee);
