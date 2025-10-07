// const user = new Object ()
// singleton


const user = {}
// non singleton
user.id = "aa_123"
user.name = "sss"
// console.log(user);

// 
const newUser = {
    id: "ddd_44",
    userName: {
        fullName: {
            firstName: "sagar",
            lastName: "shah",
        }
    }
}
console.log(newUser.userName.fullName.lastName);


// like Concat
const n1 = { 1: "a" , 2: "b"}
const n2 = { 4: "e" , 5: "f"}
const n3 = { 7: "e" , 8: "f"}

// M-1
// const n4 = Object.assign(n1 , n2)
// {} --> target ,        n1 , n2 , n3 -->source
// const n4 = Object.assign({} , n1 , n2 , n3)

// M-2 (spread ...)
const n4 = {...n1 , ...n2 , ...n3}
console.log(n4);


// obj in arr

const arr = [
    {
        id: 1,
        city: "pune" 
    },
    {
        id: 2,
        city: "jaipur" 
    },
    {
        id: 3,
        city: "bangaluru" 
    }
] 
console.log(arr[1].city);

// to grabe insides of database
console.log(user);
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

// if any proprty are there or not in code to check it using....   ans get in boolean
console.log(user.hasOwnProperty("city"));



// ------- new video ------- de-structure ------- 

const com = {
    id: "aa_123",
    name: "sss"
}
// console.log(com.id);

// let de-struct it
const {id} = com
console.log(id);






