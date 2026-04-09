// Lesson 06: Type Conversion And Operators
// Goal: Learn calculations, comparisons, and basic type conversion.
// Slide coverage: operators, weak typing, value conversion basics.

let a = 20;
let b = 6;

console.log(a + b); // Expected output: 26
console.log(a - b); // Expected output: 14
console.log(a * b); // Expected output: 120
console.log(a / b); // Expected output: 3.333...
console.log(a % b); // Expected output: 2

console.log(a > b); // Expected output: true
console.log(a === 20); // Expected output: true
console.log("5" == 5); // Expected output: true
console.log("5" === 5); // Expected output: false

console.log(Number("25") + 5); // Expected output: 30
console.log(String(45)); // Expected output: 45
console.log(Boolean(0)); // Expected output: false

// Common mistake:
// Prefer === over == when you want safer comparisons.

// Practice:
// 1. Print the result of 12 % 5.
// 2. Convert "99" to a number and add 1.
// 3. Compare "7" and 7 using == and ===.

// Learn more on W3Schools:
// W3Schools Operators: https://www.w3schools.com/js/js_operators.asp
