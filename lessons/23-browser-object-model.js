// Lesson 23: Browser Object Model
// Goal: Understand the browser objects around the page, not just inside the page.
// Slide coverage: BOM and window object.

if (typeof window !== "undefined") {
  console.log(window.location.href);
  console.log(window.scrollX);
  console.log(window.scrollY);
}

// The BOM includes browser-level objects such as:
// window, location, history, alert, confirm, and more.

// Common mistake:
// The DOM is about the page structure.
// The BOM is about browser-level objects and behavior.

// Practice:
// 1. Read window.location.href in a browser.
// 2. Explore alert and confirm conceptually.
// 3. Print scroll positions.

// Learn more on W3Schools:
// W3Schools Window Object: https://www.w3schools.com/js/js_window.asp
