// التبديل بين الأقسام
function showTodoSection() {
  document.getElementById("welcomeSection").classList.add("hidden");
  document.getElementById("todoSection").classList.remove("hidden");
}

function showWelcomeSection() {
  document.getElementById("todoSection").classList.add("hidden");
  document.getElementById("welcomeSection").classList.remove("hidden");
}

// تحميل المهام عند فتح الصفحة
document.addEventListener("DOMContentLoaded", loadTasks);

// إضافة مهمة جديدة
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("أكتبي المهمة أولًا!");
    return;
  }

  const task = {
    text: taskText,
    completed: false
  };

  saveTask(task);
  taskInput.value = "";
  renderTasks();
}

// حفظ المهمة في localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحميل المهام
function loadTasks() {
  renderTasks();
}

// عرض المهام
function renderTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return;

  taskList.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleComplete(index));

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.marginRight = "10px";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(checkbox);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// حذف مهمة
function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// تعليم كمكتملة
function toggleComplete(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}