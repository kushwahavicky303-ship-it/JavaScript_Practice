let user1 = {
    name: "Aditya",
    age: 22
};

let user2 = user1;

user2.name = "Rahul";

console.log(user1.name); // Rahul
console.log(user2.name); // Rahul
// user1 refers to an object in heap memory.
//user2 = user1 copies the reference.
//Both variables refer to the same object.
//Changing the object through user2 is visible through user1.