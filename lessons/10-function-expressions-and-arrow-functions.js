// Lesson 10: Function Expressions And Arrow Functions
// Goal: Learn function expressions and modern arrow function syntax.
// Slide coverage: function expression, arrow functions, implicit return, this note.

let sum = function (a, b, c) {
  return a + b + c;
};

console.log(sum(1, 2, 3)); // Expected output: 6

let quickSum = (a, b, c) => a + b + c;
console.log(quickSum(1, 2, 3)); // Expected output: 6

// Arrow functions are compact, especially for short returns.
// Normal functions are often easier for multi-line logic.

// Common mistake:
// Arrow functions do not create their own this in the same way as normal functions.

// Practice:
// 1. Rewrite a normal function as an arrow function.
// 2. Create an arrow function that doubles a number.

// Learn more on W3Schools:
// W3Schools Arrow Functions: https://www.w3schools.com/js/js_arrow_function.asp
