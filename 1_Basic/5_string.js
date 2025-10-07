const name = "sbs"
const id = 454

console.log(`name is ${name} and my id is ${id}`);


const food = new String("pizza")    
console.log(food);
console.log(food.length);
console.log(food.toUpperCase());
console.log(food.charAt(2));
console.log(food.indexOf('a'));

const newFood = food.substring(0,3)
console.log(newFood);

const nextFood = new String("   fgd  ")
console.log(nextFood);
console.log(nextFood.trim());


const theFood = new String("dssdes--wdef")
console.log(theFood);
console.log(theFood.replace('--' , '~~'));
console.log(theFood.includes('s'));
console.log(theFood.split('--'));







