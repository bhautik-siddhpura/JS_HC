
// primitive - 7 type
// string , number , boolean , null , undefined , symbol , bigInt 

const myName = "sbs"
const num = 15
const val = 48.5
const isIt = null
const car = undefined

const id = Symbol('454')
const nextId = Symbol('454')
console.log(id == nextId);

const bigIntNum = 45548115102541n
console.log(typeof bigIntNum);


// refrence (Non primitive)
// array , obj , fun

const letter = ["abc" , "pyq" , "xyz"];
console.log(typeof letter);

let myObj = {
    cName : "sbs",
    age : "18",
}
console.log(typeof myObj);

const myFun = function(){
    console.log("hello..");
}
console.log(typeof myFun);


// stack (primitive) , heap(Non primitive)
let chanel = "sss"

let nextChanel = chanel
nextChanel = "bbb"

console.log(chanel);
console.log(nextChanel);

let userOne = {
    email : "davv45@gmail.com",
    id : 4552
}

let userTwo = userOne
userTwo.email = "qwderg787@gmail.com"


console.log(userOne.email);
console.log(userTwo.email);