// Lesson 31: Advanced JavaScript Concepts
// Goal: Understand deeper behavior behind scope, hoisting, and closures.
// Slide coverage: advanced concepts section.

console.log(myVar); // Expected output: undefined
var myVar = 10;

function createCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // Expected output: 1
console.log(counter()); // Expected output: 2

// var is hoisted differently from let and const.
// Closure lets a function remember outer variables.

// Common mistake:
// Hoisting existing does not mean code should be written in confusing order.

// Practice:
// 1. Compare var and let with a small example.
// 2. Write a closure that remembers a value.
// 3. Explain what hoisting means in simple words.

// Learn more on W3Schools:
// W3Schools Hoisting: https://www.w3schools.com/js/js_hoisting.asp
