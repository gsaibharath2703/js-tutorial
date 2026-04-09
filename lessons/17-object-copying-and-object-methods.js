// Lesson 17: Object Copying And Object Methods
// Goal: Understand object mutation, copying, and object methods.
// Slide coverage: copying objects wrong way, object methods, Object constructor note.

let person = {
  name: "Abhishek",
  age: 30,
  introduce() {
    return `Hi, I am ${this.name}`;
  },
};

console.log(person.introduce()); // Expected output: Hi, I am Abhishek

let anotherPerson = person;
anotherPerson.name = "Ajay";

console.log(person.name); // Expected output: Ajay
// This shows both variables point to the same object.

let copiedPerson = { ...person };
copiedPerson.name = "Riya";

console.log(person.name); // Expected output: Ajay
console.log(copiedPerson.name); // Expected output: Riya

let blankObject = new Object();
blankObject.city = "Delhi";
console.log(blankObject.city); // Expected output: Delhi

// Common mistake:
// Copying with = does not create a new separate object.

// Practice:
// 1. Create an object with a method.
// 2. Copy it using spread.
// 3. Change a property in the copy and compare both results.

// Learn more on W3Schools:
// W3Schools Object Methods: https://www.w3schools.com/js/js_object_methods.asp
