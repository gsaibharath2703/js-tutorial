const signupForm = document.getElementById("signupForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const messageBox = document.getElementById("messageBox");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const password = passwordField.value.trim();

  if (name === "") {
    messageBox.textContent = "Name is required.";
  } else if (!email.includes("@")) {
    messageBox.textContent = "Please enter a valid email.";
  } else if (password.length < 8) {
    messageBox.textContent = "Password must be at least 8 characters.";
  } else {
    messageBox.textContent = "Form looks valid.";
  }
});
