// Lesson 21: Events Basics
// Goal: Respond to user actions in the browser.
// Slide coverage: DOM events and event handling.

if (typeof document !== "undefined") {
  const button = document.querySelector("#saveButton");

  if (button) {
    button.addEventListener("click", function () {
      console.log("Button clicked");
    });
  }

  document.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
  });
}

// Common mistake:
// addEventListener("click", handler()) calls the function immediately.
// addEventListener("click", handler) passes the function correctly.

// Practice:
// 1. Add a click listener to a button.
// 2. Print a message when it is clicked.
// 3. Add a keydown listener and print the key name.

// Learn more on W3Schools:
// W3Schools Events: https://www.w3schools.com/js/js_events.asp
