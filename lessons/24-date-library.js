// Lesson 24: Date Library
// Goal: Create dates and read useful date parts.
// Slide coverage: Date constructor, get methods, time formatting.

let d = new Date();
console.log(d); // Expected output: current date object
console.log(d.getDay()); // Expected output: 0 to 6
console.log(d.getDate()); // Expected output: day of month
console.log(d.getMonth()); // Expected output: 0 to 11
console.log(d.getFullYear()); // Expected output: current year
console.log(d.getTime()); // Expected output: milliseconds timestamp
console.log(d.toUTCString()); // Expected output: UTC string
console.log(d.toISOString()); // Expected output: ISO string

let customDate = new Date(2019, 11, 24, 10, 33, 30, 0);
console.log(customDate); // Expected output: a date for Dec 24 2019

// Common mistake:
// Months start at 0, so 11 means December.

// Practice:
// 1. Create your own custom date.
// 2. Print the year and month.
// 3. Print the timestamp using getTime().

// Learn more on W3Schools:
// W3Schools Dates: https://www.w3schools.com/js/js_dates.asp
