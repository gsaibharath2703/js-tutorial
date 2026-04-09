// Lesson 12: Returning Functions And Closures
// Goal: Learn how one function can return another and remember data.
// Slide coverage: function returning function, closure.

function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

const addFive = makeAdder(5);
console.log(addFive(2)); // Expected output: 7

// The inner function remembers x even after makeAdder has finished.
// That remembered access is called a closure.

// Common mistake:
// Students think the outer variable disappears completely after the outer function runs.

// Practice:
// 1. Create a makeMultiplier function.
// 2. Return another function from it.
// 3. Use it to multiply a number by 3.

// Learn more on W3Schools:
// W3Schools Closures: https://www.w3schools.com/js/js_function_closures.asp
