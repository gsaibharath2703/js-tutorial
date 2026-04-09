// Lesson 04: Data Types Primitives
// Goal: Understand the primitive data types used most often in JavaScript.
// Slide coverage: number, string, boolean, undefined, null, weak typing.

let age = 30;
let userName = "Asha";
let isReady = true;
let notAssigned;
let emptyValue = null;

console.log(age); // Expected output: 30
console.log(userName); // Expected output: Asha
console.log(isReady); // Expected output: true
console.log(notAssigned); // Expected output: undefined
console.log(emptyValue); // Expected output: null

// JavaScript is weakly typed.
// That means the language can let the same variable hold different kinds of values.
let value = 10;
value = "ten";
console.log(value); // Expected output: ten

// Common mistake:
// null and undefined are not the same idea.
// undefined usually means "not assigned yet".
// null usually means "intentionally empty".

// Practice:
// 1. Create one number, one string, and one boolean.
// 2. Print all three.
// 3. Create a variable without assigning anything and print it.

// Learn more on W3Schools:
// W3Schools Data Types: https://www.w3schools.com/js/js_datatypes.asp
