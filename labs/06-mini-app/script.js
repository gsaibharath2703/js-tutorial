const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const clearTasksButton = document.getElementById("clearTasksButton");

let tasks = JSON.parse(localStorage.getItem("hackathon-tasks") || "[]");

function saveTasks() {
  localStorage.setItem("hackathon-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <div class="meta">Priority: ${task.priority}</div>
      </div>
      <button data-index="${index}">Done</button>
    `;
    taskList.appendChild(item);
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskTitle.value.trim();

  if (title === "") {
    return;
  }

  tasks.push({
    title,
    priority: taskPriority.value,
  });

  saveTasks();
  renderTasks();
  taskForm.reset();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const index = Number(button.dataset.index);
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
});

clearTasksButton.addEventListener("click", () => {
  tasks = [];
  saveTasks();
  renderTasks();
});

renderTasks();
