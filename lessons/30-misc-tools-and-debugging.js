// Lesson 30: Misc Tools And Debugging
// Goal: Use simple tools and habits that help while building JavaScript projects.
// Slide coverage: misc tools section.

let price = 250;
let quantity = 3;

console.log("Price:", price);
console.log("Quantity:", quantity);
console.log("Total:", price * quantity);

try {
  const data = JSON.parse('{"valid": true}');
  console.log(data.valid); // Expected output: true
} catch (error) {
  console.log(error.message);
}

// Common mistake:
// Beginners often change code randomly without reading the real error message first.

// Practice:
// 1. Add debug console logs around a calculation.
// 2. Write a small try...catch block.
// 3. Explain what information an error message gives you.

// Learn more on W3Schools:
// W3Schools Debugging: https://www.w3schools.com/js/js_debugging.asp
