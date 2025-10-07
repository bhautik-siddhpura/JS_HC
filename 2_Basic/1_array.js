const myArr = [1,2,4,8,9]
console.log(myArr[1]);

const newArr = new Array(4,8,6,9,2)
console.log(newArr[1]);

// METHOD

myArr.push(10)
console.log(myArr);

myArr.pop() 
console.log(myArr);

myArr.unshift(50)
console.log(myArr);

myArr.shift()
console.log(myArr);

console.log(myArr.includes(2));
console.log(myArr.indexOf(2));

const strArr = myArr.join()
console.log(strArr);
console.log(typeof strArr);

// SLICE& SPLICE
console.log('A' , myArr);

const nA1 = myArr.slice(1,3)
console.log(nA1);

console.log('B' , myArr);
const nA2 = myArr.splice(1,3)

console.log('C' , myArr);

console.log(nA2);




