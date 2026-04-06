//.length using a variable
const music = ["Usher", "CrissMJ", "Keyshia", "BeckyG", "Tinashe", "Alicia", "Giveon"];
console.log(music[3])
console.log(music[music.length - 1]); 

//.length using a function
function fruitsLength(array) {
    return array.length;
}

const fruits = [
    "apple", 
    "orange", 
    "pamagrates", 
    "banana", 
    "Papaya", 
    "mango", 
    "Grapes", 
    "Passion", 
    "Melon"
];
console.log(fruits[fruits.length - 1]); 
console.log(fruitsLength(fruits));
console.log(fruits[3])

//.at()
// #gets an item from an array using it's index
console.log(fruits.at(2));

//.join() 
// #combines all items in an array into one string.
console.log(fruits.join());

//.pop()
// #removes the last item from an array
fruits.pop();
console.log(fruits);

//.shift()
//#removes the first item from an array
fruits.shift();
console.log(fruits);

//.splice()
//#removes a specific item from the array
fruits.splice(3, 1);
console.log(fruits);

//.unshift()
//#adds an item at the beginning of an array
fruits.unshift("kiwi");
console.log(fruits);

//.push()
//#adds an item at the end of an array
fruits.push("pineapple");
console.log(fruits);

//.slice()
//#copies a portion of an array without changing the original array.
console.log(fruits.slice(2, 5));

//.includes()
//#checks if an item exists in the array (true/false)
console.log(fruits.includes("banana"));

//.concat()
//#joins two arrays together
const moreFruits = ["strawberry", "blueberry"];
const allFruits = fruits.concat(moreFruits);
console.log(allFruits);

//.map()
//#creates a new array by modifying each item
const upperFruits = fruits.map(function(fruit) {
    return fruit.toUpperCase();
});
console.log(upperFruits);

//.find() #returns the first item that matches a condition
//.filter() #filters items that only match a condition
const foundFruit = fruits.find(function(fruit) {
    return fruit.startsWith("m");
});
console.log(foundFruit);

const newFruits = fruits.filter(fruit => fruit.startsWith("p"));
console.log(newFruits);

//Array.isArray()
//#checks if an array exists
console.log(Array.isArray(fruits));
console.log(Array.isArray({}));
console.log(Array.isArray(29));

//.toString()
//#converts dataTypes to string
const num = [33, 44, 55];

console.log(num.toString());

//delete
//#removes a value from an array
delete fruits[4];
console.log(fruits);

//.flat()
//#removes subarrays
const age = [21, 24, [17, 19]];
const age2 = [21, [24, [17, 19]]];
const newAge = age.flat();
console.log(newAge);
console.log(age.flat());
console.log(age2.flat(Infinity));

//.filter()
//#filters items that only match a condition
const numbers = [1, 2, 3, 4];

const result = numbers.filter(num => num > 2);

console.log(result);

//.reduce()
//#reduces an array to one string value
const product = numbers.reduce((acc, num) => acc*num, 1)

console.log(product);

//.sort() .reverse()
//#sorts and reverses the order of elements in the array
numbers.sort((a, b) => b - a);
console.log(numbers);

numbers.reverse();
console.log(numbers);
