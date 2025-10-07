// type of date is obj

// console.log(Date());
// console.log(Date.toString);


let myDate = new Date()
console.log(myDate);

console.log(myDate.toDateString());

console.log(myDate.toLocaleString());
console.log(myDate.toString());
console.log(typeof myDate);



// let theDate = new Date()
// let theDate = new Date(2024, 0 , 14)
// let theDate = new Date(2024, 0 , 14 , 4 , 0)
// let theDate = new Date("2024-01-14")
let theDate = new Date("01-14-2024")
console.log(theDate);
console.log(theDate.toLocaleString());

let soDate = Date.now()
console.log(soDate);
console.log(theDate.getTime());
console.log(theDate.getDay());
// from start date to define date time in milisec

console.log(Math.floor(Date.now()/1000));
// time in sec from 1 jan 1970

theDate.toLocaleString('default', {
    weekday : "long"
})


