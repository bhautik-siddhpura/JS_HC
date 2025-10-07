//  two way to define the obj
// literal & constructor

// build by constructor then call - Singleton  



// M-1 obj LITERAL (key - val)

// symbol 
const sym = Symbol("abc");

const obj = {
    "user name" : "om", 
    age : 18,
    // sym : "xyz__85", string
    [sym] : "xyz",
    // right syntax
    location : "pune",
    emailId : "dwfer12@gmail.com",
    isWorking : false,
    lastLogin : ["monday" , "sunday"]
}

console.log(obj.emailId);
console.log(obj["emailId"]);

// console.log(obj.user name);  Not Possible
console.log(obj["user name"]);

// console.log(sym);
// console.log(typeof obj.sym);   string
console.log(obj[sym]);
// console.log(obj);

    

// 
obj.emailId = "aaaa@gmail.com"
// Object.freeze(obj)
obj.emailId = "bbb@gmail.com"
console.log(obj);

// 
obj.greeting = function() {
    console.log("hello ....");   
}   
console.log(obj.greeting());

obj.grettingTwo = function() {
    console.log(`to refer loc of obj ${this.location}`);   
}
console.log(obj.greetingTwo());


