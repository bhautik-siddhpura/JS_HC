// 
// function addNum(n1 , n2) {
//     console.log(n1 + n2);
// }

// addNum(12 , 88)
// addNum(12 , "88")
// addNum(12 , 'b')


// 
function addNum(n1 , n2) {
    // let res = n1 + n2
    // return res
    return n1 + n2

}
const res = addNum(12 , 88)
// console.log("RESULT : " , res);


// 
// function login(userName) {
//     return (`congratulation ${userName} your account is created`)
// }
// console.log(login("fenny"));
// console.log(login(""));         -->empty


// function login(userName) {
//     if (userName === undefined) {
//         console.log("please enter valid data ");
//         return
//     }
//     return (`congratulation ${userName} your account is created`)
// }
// console.log(login("fenny"));


// function login(userName) {
//     if (!userName) {
//         console.log("please enter valid data ");
//         return
//     }
//     return (`congratulation ${userName} your account is created`)
// }
// console.log(login());
// console.log(login());        --> undefine

 
// to resolve above thing
function login(userName = "finally") {
    if (!userName) {
        console.log("please enter valid data ");
        return
    }
    return (`congratulation ${userName} your account is created`)
}
// console.log(login());
console.log(login("Buddy"));

    