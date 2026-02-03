const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
}

loadTasks();

addBtn.addEventListener("click", () => {
  if (taskInput.value === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskInput.value}</span>
    <button>❌</button>
  `;

  li.querySelector("span").onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  li.querySelector("button").onclick = () => {
    li.remove();
    saveTasks();
  };

  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
});
