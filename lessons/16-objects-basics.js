// Lesson 16: Objects Basics
// Goal: Create objects and read data using keys.
// Slide coverage: object literal, dot access, bracket access, nested objects.

let person = {
  name: "Abhishek",
  age: 30,
  address: "Street 10, Mumbai, India",
  phone: 8888888888,
};

console.log(person.name); // Expected output: Abhishek
console.log(person["age"]); // Expected output: 30

let nestedPerson = {
  name: "Abhishek",
  address: {
    street: "Street 10",
    city: "Mumbai",
    country: "India",
  },
};

console.log(nestedPerson.address.city); // Expected output: Mumbai

// Common mistake:
// Dot notation works for known keys.
// Bracket notation is useful when the key is dynamic or has special characters.

// Practice:
// 1. Create an object called book.
// 2. Add title, author, and year.
// 3. Print one property with dot notation and one with bracket notation.

// Learn more on W3Schools:
// W3Schools Objects: https://www.w3schools.com/js/js_objects.asp
