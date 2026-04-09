const clickMeButton = document.getElementById("clickMeButton");
const nameInput = document.getElementById("nameInput");
const feedbackBox = document.getElementById("feedbackBox");

clickMeButton.addEventListener("click", () => {
  feedbackBox.textContent = "Button click event detected.";
});

nameInput.addEventListener("input", (event) => {
  feedbackBox.textContent = `Typing detected: ${event.target.value}`;
});
