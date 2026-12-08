let time = new Date();
console.log(time.getMinutes());
console.log(time.getSeconds());
console.log(time.getHours());
console.log(time.getMilliseconds());
//setting time and date
let myTime = new Date();
myTime.setFullYear(2027);
myTime.setDate(29);
myTime.setMonth(10);
console.log(myTime);
console.log(myTime.toDateString());

let date = new Date();
console.log(date.toDateString());
console.log(date.toTimeString());
