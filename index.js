// 1. 
var myName = "Jay Ompad";

// 2. 
let myAge = "22";

// 3. 
const PI = 3.1416;

// 4. 
let isStudent = Number(myAge) < 25;

// 5. 
let person = {
    firstName: "Jay",
    lastName: "Ompad",
    age: myAge,
    address: {
        street: "Piapi, Blvrd",
        city: "Davao",
        country: "Philippines" 
    }
};

// 6. 
let colors = ["red", "blue", "green", "yellow", "red"];

// Reverse and Transform
let words = ["apple", "banana", "grape", "mango"];
let transformedWords = [];

for (let word of words) {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }
    transformedWords.push(reversed.toUpperCase());
}

console.log("Original words:", words);
console.log("Transformed words:", transformedWords);

// Filtering and Counting
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filtered = [];
let count = 0;

for (let num of numbers) {
    if (num % 2 === 0 && num > 20) {
        filtered.push(num);
        count++;
    }
}

console.log(`Found ${count} numbers: [${filtered.join(", ")}]`);
