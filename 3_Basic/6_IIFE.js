// IIFE(Immediately Invoked Function Expression)

// global scope ke variable ke pollution ko hatane ke liye kahi bar use the IIFE
(function f1() {
    console.log("cdsv");
    
}) ();
// ; require
// defination - execution       f1 - ()


// IIFE by arrow fun
( () => {
    console.log("ghhr");
    
} ) ();


// IIFE by arrow fun
( (id) => {
    console.log(`ID is : ${id}`);
    
} ) ("om_123")

