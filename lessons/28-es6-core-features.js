// Lesson 28: ES6 Core Features
// Goal: Learn modern JavaScript features used in everyday code.
// Slide coverage: ES6 JavaScript section.

let city = "Jaipur";
const language = "JavaScript";
console.log(`${city} uses ${language}`); // Expected output: Jaipur uses JavaScript

function greet(name = "Guest") {
  return `Hello, ${name}`;
}

console.log(greet()); // Expected output: Hello, Guest

// Common mistake:
// const prevents reassignment of the variable name, but not all changes inside objects.

// Practice:
// 1. Use a template literal.
// 2. Create a function with a default parameter.
// 3. Compare let and const in your own words.

// Learn more on W3Schools:
// W3Schools ES6: https://www.w3schools.com/js/js_es6.asp
