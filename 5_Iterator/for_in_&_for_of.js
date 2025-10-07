

// ============================================================================
// Iteration --> obj, str, arr
// ============================================================================

// for(i=0; i<=10; i++) {
//     const ele = i
//     console.log(ele);
// }

// ============================================================================
// for of for the Map
// ============================================================================

const value = [1, 2, 3, 4, 5]
for (const val of value) {
    // console.log(val)
}

const map = new Map()
map.set("Ind","india")
map.set("Jpn","Japan")
map.set("Gen","Germany")
map.set("Ind","india")

// console.log(map);


for (const [key , value] of map)
{
    // console.log(key , value);
    
}

// ============================================================================
// for of not work for the obj
// ============================================================================

// const obj = {
//     name: "bhautik",
//     id: "om_123"
// }

// for (const [key ,value] of obj){
//     console.log(key , value);
    
// }

// not work


// ============================================================================
// for in able to work on obj
// ============================================================================


const myObj = {
    js: "javaScript",
    cpp: "c++",
    py: "python"
}

for (const key in myObj) {
//    console.log(key);
    // console.log(`${key} shortcut for the ${myObj[key]}`);
}


// ============================================================================
// for in for the Arr
// ============================================================================


const arr = ["om", "jay", "neel"]

for(const key in arr){
    console.log(key);
    
}

// ============================================================================
// for in for Map  --> code run but not get o/p bec. of map is iteratable
// ============================================================================


const map_2 = new Map()
map_2.set("Ind","india")
map_2.set("Jpn","Japan")
map_2.set("Gen","Germany")
map_2.set("Ind","india")

for(const key in map_2){
    console.log(key);
}