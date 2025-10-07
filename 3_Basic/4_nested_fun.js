function one() {
    const name = "sbs"
    
    function two() {
        const id = "df__13"
        console.log(name);
    }
    // console.log(id);

    two()   
}
one()

// ----------------------------------------------


// nested if 

if (true) {
    const nweName = "bhautik"
    if (nweName === "bhautik") {
        const web = "zakar"
        console.log(nweName + web);
        
    }

    // console.log(web);
    

}
// console.log(nweName);

// ----------------------------------------------



// declare two way to fun

// possible
addOne(10)

function addOne(num){
    return num + 1
}
// addOne(10)

// ----------------------------------------------

// Not possible --> error
// addTwo()
const addTwo = function(num){
    return num + 1
}

addTwo()

