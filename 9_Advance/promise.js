// ------------------------- M-1 -------------------------
const pro_1 = new Promise(function (resolve, reject) {
    
    setTimeout(function () {
        console.log("Async task completed");
        resolve()
    } ,1000)
})

pro_1.then(function () {
    console.log("promise consumed");  
})


// ------------------------- M-2 -------------------------
new Promise(function(resolve, reject) {
    setTimeout(function () {
        console.log("Async task 2");
        resolve()
    },1000)

}).then(function () {
    console.log("Async task 2 resolve");    
})

// ------------------------- M-3 -------------------------
const pro_3 = new Promise(function (resolve , reject) {
    setTimeout(function () {
        resolve({empName: "mayur" , empId: "mayur123"})
    } ,1000)
})

pro_3.then(function (data) {
    console.log(data);
})

// ------------------------- M-4 -------------------------

const pro_4 = new Promise(function (resolve ,reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({empName: "krish" , empId: "krish123"})
        }
        else{
            reject("No such data found")
        }
    } ,1000)
})

pro_4.then( (data) => {
        console.log(data);
        return data.empName
}).then( (empName) => {
        console.log(empName);
}).catch( function(error) {
        console.log(error);
}).finally( () => console.log("Either resolve or reject"))



// ------------------------- M-5 -------------------------

const pro_5 = new Promise(function (resolve ,reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({empName: "harsh" , empId: "harsh123"})
        }
        else{
            reject("No such data found in pro_5")
        }
    } ,1000)
})

// use for data collection
// wait few time and then give response
async function consumePro_5(){
        try {
            const storeFun = await pro_5
            console.log(storeFun); 
        } catch (error) {
            console.log(error);
        }  
}
 consumePro_5()

// -------------------------  --fetch-----------------------

 fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.