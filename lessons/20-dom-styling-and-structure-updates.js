// Lesson 20: DOM Styling And Structure Updates
// Goal: Change classes, styles, and page structure from JavaScript.
// Slide coverage: DOM updates beyond plain text.

if (typeof document !== "undefined") {
  const box = document.querySelector(".box");

  if (box) {
    box.classList.add("active");
    box.style.border = "2px solid green";
  }

  const newItem = document.createElement("li");
  newItem.textContent = "New item";
}

// Common mistake:
// Overusing innerHTML can make code harder to reason about and may create security problems.

// Practice:
// 1. Create a new paragraph with document.createElement().
// 2. Set its text.
// 3. Append it to an existing container.

// Learn more on W3Schools:
// W3Schools DOM CSS: https://www.w3schools.com/js/js_htmldom_css.asp
