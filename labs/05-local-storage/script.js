const noteInput = document.getElementById("noteInput");
const saveButton = document.getElementById("saveButton");
const loadButton = document.getElementById("loadButton");
const clearButton = document.getElementById("clearButton");
const statusBox = document.getElementById("statusBox");

saveButton.addEventListener("click", () => {
  localStorage.setItem("saved-note", noteInput.value);
  statusBox.textContent = "Note saved to localStorage.";
});

loadButton.addEventListener("click", () => {
  noteInput.value = localStorage.getItem("saved-note") || "";
  statusBox.textContent = "Note loaded from localStorage.";
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem("saved-note");
  noteInput.value = "";
  statusBox.textContent = "Saved note cleared.";
});
