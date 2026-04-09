// Lesson 07: Conditionals And Truthy Falsy
// Goal: Make decisions using conditions and understand truthy and falsy values.
// Slide coverage: flow control foundation.

let marks = 72;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
  // Expected output: Grade C
} else {
  console.log("Try again");
}

let input = "";
if (input) {
  console.log("Input provided");
} else {
  console.log("Input is empty");
  // Expected output: Input is empty
}

// Common mistake:
// = assigns a value, but === compares values.

// Practice:
// 1. Create a variable age.
// 2. Print "Adult" if age is 18 or more.
// 3. Print "Minor" otherwise.

// Learn more on W3Schools:
// W3Schools If Else: https://www.w3schools.com/js/js_if_else.asp
