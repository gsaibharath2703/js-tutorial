// Lesson 09: Functions Basics
// Goal: Understand normal function definition, arguments, and return values.
// Slide coverage: defining functions, calling functions, return vs no return.

function sum(a, b, c) {
  return a + b + c;
}

console.log(sum(2, 3, 4)); // Expected output: 9

function printSum(a, b, c) {
  console.log(a + b + c);
}

printSum(2, 3, 4); // Expected output: 9
console.log(printSum(2, 3, 4)); // Expected output: undefined

// A function with return gives back a value.
// A function without return gives back undefined.

// Common mistake:
// Writing a function is not enough. You must call it.

// Practice:
// 1. Create a function called greet.
// 2. It should take one name.
// 3. Return "Hello, <name>".

// Learn more on W3Schools:
// W3Schools Functions: https://www.w3schools.com/js/js_functions.asp
