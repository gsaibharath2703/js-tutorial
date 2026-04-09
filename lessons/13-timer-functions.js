// Lesson 13: Timer Functions
// Goal: Learn the basic browser and JavaScript timer functions.
// Slide coverage: setTimeout, setInterval.

setTimeout(() => {
  console.log("Hello after delay");
  // Expected output after delay: Hello after delay
}, 500);

let times = 0;
let intervalId = setInterval(() => {
  times += 1;
  console.log("Interval call:", times);
  if (times === 2) {
    clearInterval(intervalId);
  }
}, 300);

// setTimeout runs once after the delay.
// setInterval runs again and again until cleared.

// Common mistake:
// Forgetting clearInterval can make repeated work continue forever.

// Practice:
// 1. Use setTimeout to print after 1 second.
// 2. Use setInterval to count to 3 and then stop it.

// Learn more on W3Schools:
// W3Schools Timing Events: https://www.w3schools.com/js/js_timing.asp
