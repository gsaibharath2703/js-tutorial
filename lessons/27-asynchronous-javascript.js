// Lesson 27: Asynchronous JavaScript
// Goal: Understand delayed work, promises, and async/await.
// Slide coverage: asynchronous JavaScript section.

console.log("Start");

setTimeout(() => {
  console.log("Later");
}, 300);

console.log("End");
// Expected order: Start, End, Later

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function run() {
  await wait(100);
  console.log("Promise finished");
}

run();

// Common mistake:
// Asynchronous code does not always finish in top-to-bottom timing order.

// Practice:
// 1. Create a setTimeout that prints after 1 second.
// 2. Wrap a timer in a Promise.
// 3. Await it in an async function.

// Learn more on W3Schools:
// W3Schools Async: https://www.w3schools.com/js/js_async.asp
