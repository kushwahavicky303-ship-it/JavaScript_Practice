if("aditya"){
    console.log("Truthy value");
}
if(100){
    console.log("truthy value");
}
if(0){
    console.log("falsy value");
}
if(null){
    console.log("falsy value");

}
if(undefined){
    console.log("falsy value");
}
let number = "0";
if(number){
    console.log("truthy value");
}
if([]){
    console.log("truthy value");
}
if({}){
    console.log("truthy value");
}

//logical !
let value = "";

if (!value) {
    console.log("A");
} else {
    console.log("B");
}
//practical example
let username = "";

if (username) {
    console.log("Welcome", username);
} else {
    console.log("Please enter your name");
}