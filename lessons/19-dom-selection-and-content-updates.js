// Lesson 19: DOM Selection And Content Updates
// Goal: Select elements and update their content.
// Slide coverage: DOM querying and changing page content.

if (typeof document !== "undefined") {
  const title = document.getElementById("title");
  const firstNote = document.querySelector(".note");
  const allItems = document.querySelectorAll("li");

  if (title) {
    title.textContent = "Updated Title";
  }

  if (firstNote) {
    firstNote.textContent = "Updated note text";
  }

  console.log(allItems.length);
}

// Common mistake:
// querySelector returns the first match only, not all matches.

// Practice:
// 1. Select an element by id.
// 2. Select an element by class.
// 3. Change its textContent.

// Learn more on W3Schools:
// W3Schools DOM Elements: https://www.w3schools.com/js/js_htmldom_elements.asp
