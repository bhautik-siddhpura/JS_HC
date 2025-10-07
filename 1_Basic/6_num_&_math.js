// --------------------------------- NUM ---------------------------------

const num = 50
console.log(num);

const numNew = new Number(54.96894)
// right way
console.log(numNew);

console.log(numNew.toString());
console.log(numNew.toString().length);
// convert in string

console.log(numNew.toFixed(2));
console.log(numNew.toPrecision(2));
// use in production

const hundred = 1000000000
console.log(hundred.toLocaleString());
// US stander
console.log(hundred.toLocaleString("en-IN"));
// INDIA stander


// --------------------------------- MATH ---------------------------------
 

console.log(Math);
console.log(Math.abs(-4));
// convert only - to +
console.log(Math.round(54.6));
console.log(Math.ceil(54.6));
console.log(Math.floor(54.6));
console.log(Math.max(54 , 488 , 12));
console.log(Math.min(54 , 48 , 12));

console.log(Math.random());
console.log((Math.random() * 10) + 1);
console.log((Math.random() * 10) + 1);

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min);




    


 

