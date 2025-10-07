// ============================================================================
// Never return forEach AnyThing
// ============================================================================

const arr = ["python", "c++", "java", "c"]

const data =  arr.forEach ( function (lan) {
        console.log(lan);
        // return data -->error
} )

console.log(data);
// undefined

// ============================================================================
// filter 
// ============================================================================
const newData = [10,20,30,40,50]

const theData =  newData.filter( (num) => num >20)

console.log(theData);

// ============================================================================
// filter when open scope, return require
// ============================================================================
// const number = [10,20,30,40,50]

// const newNum =  number.filter( (num) => {
//     return num >20
// })

// console.log(newNum);


// ============================================================================
// Above same concept using the ARRAY , Using forEach
// ============================================================================

const number = [10,20,30,40,50]

const newNum = []

number.forEach( (num) => {
    
    if (num > 20) {
        newNum.push(num)
    }
} )

console.log(newNum);



// ============================================================================
// require o/p from database
// ============================================================================


const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  let userBooks = books.filter( (bk) => bk.genre === 'History')

  userBooks = books.filter( (bk) => { 
    return bk.publish >= 1995 && bk.genre === "History"
})
  console.log(userBooks);