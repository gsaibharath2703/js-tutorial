// Lesson 22: Forms And Validation
// Goal: Read user input and validate form values.
// Slide coverage: DOM forms section.

if (typeof document !== "undefined") {
  const form = document.querySelector("#signupForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.querySelector("#name");
      const emailInput = document.querySelector("#email");
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (name === "") {
        console.log("Name is required");
      } else if (!email.includes("@")) {
        console.log("Valid email required");
      } else {
        console.log("Form is valid");
      }
    });
  }
}

// Common mistake:
// Forgetting preventDefault can submit the form before JavaScript validation finishes.

// Practice:
// 1. Add a password input.
// 2. Check if its length is at least 8.
// 3. Print a useful message if not.

// Learn more on W3Schools:
// W3Schools Validation: https://www.w3schools.com/js/js_validation.asp
