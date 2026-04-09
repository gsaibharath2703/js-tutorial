// Lesson 14: Arrays Basics
// Goal: Store ordered collections and access values by index.
// Slide coverage: arrays section foundation.

let numbers = [3, 11, 18, 4, 40, 25];

console.log(numbers[0]); // Expected output: 3
console.log(numbers.length); // Expected output: 6

numbers.push(99);
console.log(numbers); // Expected output: array now includes 99

numbers.pop();
console.log(numbers); // Expected output: 99 removed

// Common mistake:
// Arrays start at index 0, not index 1.

// Practice:
// 1. Create an array of three city names.
// 2. Print the first city.
// 3. Add one new city with push().

// Learn more on W3Schools:
// W3Schools Arrays: https://www.w3schools.com/js/js_arrays.asp
