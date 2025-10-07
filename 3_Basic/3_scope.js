// local& global scope

// inside scope local and outside global

if(true){
let a = 10
const b = 20
var c = 30

// console.log(a);
// console.log(b);
// console.log(c);
}

console.log(a);
//error      
console.log(b);
// error    

console.log(c);
// code execute but wrong things are there

