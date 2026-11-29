let date = new Date();
console.log(date);
console.log(date.toDateString());//toDateString() -->return current date day month year
console.log(date.getDate());//returns current date
console.log(date.getDay());//returns current day
console.log(date.getMonth());//returns current month
console.log(date.getFullYear());
//custom date
let myDate = new Date("2026-09-29");
console.log(myDate);
console.log(myDate.toDateString());
//date using numbers
let yourDate = new Date(2025,10,29);
console.log(yourDate);
console.log(yourDate.toDateString());


