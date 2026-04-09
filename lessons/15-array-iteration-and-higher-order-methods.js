// Lesson 15: Array Iteration And Higher Order Methods
// Goal: Process array data with loops and built-in methods.
// Slide coverage: arrays section expansion.

let nums = [1, 2, 3, 4, 5];

nums.forEach((num) => {
  console.log("forEach:", num);
});

let doubled = nums.map((num) => num * 2);
console.log(doubled); // Expected output: [2, 4, 6, 8, 10]

let even = nums.filter((num) => num % 2 === 0);
console.log(even); // Expected output: [2, 4]

let found = nums.find((num) => num > 3);
console.log(found); // Expected output: 4

// Common mistake:
// map creates a new array, but forEach is mainly for side effects like printing.

// Practice:
// 1. Create an array of marks.
// 2. Use map to add 5 to each mark.
// 3. Use filter to keep only marks above 50.

// Learn more on W3Schools:
// W3Schools Array Methods: https://www.w3schools.com/js/js_array_methods.asp
