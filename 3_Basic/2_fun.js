// for shopping card functionallity

function calCartprice(val1, val2, ...price) {
    return price
}
console.log(calCartprice(200, 500, 1000, 2000, 450));



// pass obj using fun
const obj = {
    id: "bha__12",
    pasword: "23@bA"
}

function funObj(getObj) {
    console.log(`your id is ${getObj.id} and your pasword is ${getObj.pasword} `);
}

// console.log(funObj(obj));
console.log({
     id: "fen__12",
    pasword: "45$fg"
});


// pass arr using fun

const arr = [100 , 200 , 500 , 800]

function funArr(getArr) {
    return getArr[2]
}
// console.log(funArr(arr));
console.log(funArr([100, 200, 5000, 70000]));




