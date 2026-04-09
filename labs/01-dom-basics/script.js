const changeButton = document.getElementById("changeButton");
const title = document.getElementById("title");
const statusBox = document.getElementById("status");

changeButton.addEventListener("click", () => {
  title.textContent = "The DOM was updated successfully";
  title.classList.toggle("active-title");
  statusBox.textContent = "JavaScript selected the heading and changed it.";
});
