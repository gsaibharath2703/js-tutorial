// Lesson 29: ES6 Destructuring And Spread
// Goal: Extract values cleanly and copy/merge arrays or objects.
// Slide coverage: destructuring assignment and spread.

const person = {
  name: "abhishek",
  age: 30,
  phone: 8888888888,
};

const { name, age, phone } = person;
console.log(name, age, phone); // Expected output: abhishek 30 8888888888

const first = [1, 2];
const second = [3, 4];
const combined = [...first, ...second];
console.log(combined); // Expected output: [1, 2, 3, 4]

// Common mistake:
// Spread makes a shallow copy, not a full deep clone.

// Practice:
// 1. Destructure two values from an object.
// 2. Merge two arrays with spread.
// 3. Copy an object with spread and change one property.

// Learn more on W3Schools:
// W3Schools Destructuring: https://www.w3schools.com/js/js_destructuring.asp
