// Lesson 11: Callbacks And Higher Order Functions
// Goal: Understand functions that take other functions as input.
// Slide coverage: higher order functions, callback functions, calc examples.

let add = function (x, y) {
  return x + y;
};

let diff = function (x, y) {
  return x - y;
};

let calc = function (fx, a, b) {
  return fx(a, b);
};

console.log(calc(add, 4, 5)); // Expected output: 9
console.log(calc(diff, 4, 5)); // Expected output: -1

// A callback function is a function passed to another function.
// A higher-order function is a function that accepts or returns a function.

// Common mistake:
// Passing add is correct.
// Passing add() runs the function immediately.

// Practice:
// 1. Create a multiply callback.
// 2. Pass it into calc.
// 3. Print the result.

// Learn more on W3Schools:
// W3Schools Functions: https://www.w3schools.com/js/js_functions.asp
