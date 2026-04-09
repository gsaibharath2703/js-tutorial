const topicInput = document.getElementById("topicInput");
const addTopicButton = document.getElementById("addTopicButton");
const topicList = document.getElementById("topicList");

addTopicButton.addEventListener("click", () => {
  const value = topicInput.value.trim();

  if (value === "") {
    return;
  }

  const item = document.createElement("li");
  item.textContent = value;
  topicList.appendChild(item);
  topicInput.value = "";
});
