// Lesson 08: Loops
// Goal: Repeat code safely using loop statements.
// Slide coverage: flow control looping ideas.

for (let i = 1; i <= 3; i += 1) {
  console.log("For loop:", i);
}

let count = 1;
while (count <= 2) {
  console.log("While loop:", count);
  count += 1;
}

let step = 1;
do {
  console.log("Do while:", step);
  step += 1;
} while (step <= 2);

for (let n = 1; n <= 5; n += 1) {
  if (n === 3) {
    continue;
  }
  console.log("Value:", n);
}

// Common mistake:
// Forgetting to update the loop variable can create an infinite loop.

// Practice:
// 1. Print numbers from 5 to 1.
// 2. Skip the number 3.
// 3. Stop early when the number becomes 2.

// Learn more on W3Schools:
// W3Schools Loops: https://www.w3schools.com/js/js_loop_for.asp
