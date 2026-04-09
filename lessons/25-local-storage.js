// Lesson 25: Local Storage
// Goal: Store browser data locally using localStorage.
// Slide coverage: localStorage API, setItem, getItem, removeItem, clear.

if (typeof localStorage !== "undefined") {
  localStorage.setItem("name", "abhishek");
  console.log(localStorage.getItem("name")); // Expected output in browser: abhishek
  localStorage.removeItem("name");
  localStorage.clear();
}

// localStorage stores string values for the current browser origin.

// Common mistake:
// Objects must be converted with JSON.stringify before storing.

// Practice:
// 1. Store your favorite color.
// 2. Read it back.
// 3. Remove it.

// Learn more on W3Schools:
// W3Schools Web Storage API: https://www.w3schools.com/js/js_api_web_storage.asp
