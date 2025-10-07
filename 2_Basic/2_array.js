const l1 = ["A" , "B" , "C"]
const l2 = ["D" , "E" , "F"]

// M-1 use for merge 2 arr
const all = l1.concat(l2)
console.log(all);

// M-2
const spreadArr = [...l1 , ...l2]
console.log(spreadArr);

// 
const oldArr = [2,54,5, [2,8], 4, [4,8,[4,96,5]]]
const newArr = oldArr.flat(Infinity)
console.log(newArr);

console.log(Array.isArray("bhautik"));
console.log(Array.from("bhautik"));
console.log(Array.from({name : "sbs"}));    //INV

// 
let n1 = 100
let n2 = 200
let n3 = 300
console.log(Array.of(n1,n2,n3));



