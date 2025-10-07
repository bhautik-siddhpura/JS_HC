// console.log

// this --> say about current context


// const emp = {
//     name: "om",
//     id: "om__123",

//     job: function() {
//         console.log(`${this.name} your job as SDE-I`)
//         console.log(this)
//     }
// }

// emp.job()
// emp.name = "neel"
// emp.job()


// ----------------------------------------------

const emp = {
    name: "om",
    id: "om__123",

    job: function() {
        console.log(`${this.name} your job as SDE-I`)
        console.log(this)
    }
}

// emp.job()
// emp.name = "neel"
// emp.job()

console.log(this)

// now give me empty block but if run in browser then global scope become like a window


// ---------------------------------------------- // ----------------------------------------------



// function num() {
//     console.log(this);
// }
// num()
// work

// function num() {
//     let n1 = 24
//     console.log(this);
// }
// num()
// work

// function num() {
//     let n1 = 24
//     console.log(this.n1);
// }
// num()
// undefined

// ---------------------------------------------- // ----------------------------------------------

const val = function () {
    let n1 = 24
    console.log(this.n1);
}
val()
// undefined


// arrow fun
const val_2 = () => {
    let n1 = 24
    console.log(this.n1);
}
val_2()
// undefined


// ---------------------------------------------- // ----------------------------------------------

// Basic/explicite arrow fun 
// M-1 to define arrow fun
const addTwo = (n1 , n2) => {
    return n1 + n2  
}
console.log(addTwo(88 , 12));


// Implicite return arrow fun
// M-2 to define arrow fun
const addNum = (n1 , n2) => (n1 + n2)  

console.log(addNum(88 , 12));


// to define obj in arrow fun
const obj = () => ({uName: "om"})  

console.log(obj());

