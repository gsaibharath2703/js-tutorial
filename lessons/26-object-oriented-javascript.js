// Lesson 26: Object Oriented JavaScript
// Goal: Organize data and behavior using constructors and classes.
// Slide coverage: object oriented JS section.

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  describe() {
    return `${this.name} is ${this.age} years old`;
  }
}

const person = new Person("Abhishek", 30);
console.log(person.describe()); // Expected output: Abhishek is 30 years old

// Common mistake:
// this refers to the current object inside class methods.

// Practice:
// 1. Create a class called Product.
// 2. Add name and price.
// 3. Add a method that returns a short description.

// Learn more on W3Schools:
// W3Schools Classes: https://www.w3schools.com/js/js_classes.asp
