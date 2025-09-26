let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.addEventListener("DOMContentLoaded", () => {
  renderTasks("all");
  updateProgress();
});

function addTask() {
  const input = document.getElementById("task-input-field");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };
  tasks.push(task);
  saveTasks();
  renderTasks("all");
  updateProgress();
  input.value = "";
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks(
    document.querySelector(".filter-btn.active")?.textContent.toLowerCase() ||
      "all"
  );
  updateProgress();
}

function editTask(id) {
  const newText = prompt(
    "Editar tarea:",
    tasks.find((task) => task.id === id).text
  );
  if (newText && newText.trim() !== "") {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, text: newText.trim() } : task
    );
    saveTasks();
    renderTasks(
      document.querySelector(".filter-btn.active")?.textContent.toLowerCase() ||
        "all"
    );
  }
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks(
    document.querySelector(".filter-btn.active")?.textContent.toLowerCase() ||
      "all"
  );
  updateProgress();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter) {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
        <button class="btn task-checkbox ${
          task.completed ? "completed" : ""
        }" onclick="toggleTask(${task.id})">
          <span class="icon"></span>
        </button>
        <span class="task-text">${task.text}</span>
        <button class="btn edit-btn" onclick="editTask(${
          task.id
        })"><span class="icon">✏️</span></button>
        <button class="btn delete-btn" onclick="deleteTask(${
          task.id
        })"><span class="icon">🗑️</span></button>
    `;
    taskList.appendChild(li);
  });

  // Update filter button styles
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.textContent.toLowerCase().trim() === filter
    );
  });
}

function filterTasks(filter) {
  renderTasks(filter);
}

function updateProgress() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  // Update progress circle
  const circle = document.querySelector(".progress-ring__circle");
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset =
    circumference - (progress / 100) * circumference;

  // Add light beam animation
  if (progress > 0) {
    circle.classList.add("animate-progress");
    setTimeout(() => circle.classList.remove("animate-progress"), 1000);
  }

  // Update task count
  document.getElementById(
    "task-count"
  ).textContent = `${completedTasks}/${totalTasks}`;

  // Update motivation text
  const motivationText = document.getElementById("motivation-text");
  if (totalTasks === 0) {
    motivationText.textContent = "¡Comencemos!";
  } else if (completedTasks === 0 && totalTasks > 0) {
    motivationText.textContent = "¡Comencemos!";
  } else if (progress < 25) {
    motivationText.textContent = "¡Muy Bien!";
  } else if (progress < 50) {
    motivationText.textContent = "¡Perfecto!";
  } else if (progress < 75) {
    motivationText.textContent = "¡Excelente!";
  } else if (progress < 100) {
    motivationText.textContent = "¡Asombroso!";
  } else {
    motivationText.textContent = "¡Felicidades!";
    triggerFireworks();
  }
}

function triggerFireworks() {
  const fireworks = document.getElementById("fireworks");
  fireworks.classList.add("active");

  for (let i = 0; i < 20; i++) {
    const firework = document.createElement("div");
    firework.className = "firework";
    firework.style.left = `${Math.random() * 100}%`;
    firework.style.top = `${Math.random() * 100}%`;
    firework.style.setProperty("--x", `${(Math.random() - 0.5) * 12}rem`);
    firework.style.setProperty("--y", `${(Math.random() - 0.5) * 12}rem`);
    fireworks.appendChild(firework);
  }

  setTimeout(() => {
    fireworks.classList.remove("active");
    fireworks.innerHTML = "";
  }, 5000);
}

// Add progress circle gradient
const svg = document.querySelector(".progress-circle svg");
svg.innerHTML += `
    <defs>
        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#a4e057;" />
            <stop offset="100%" style="stop-color:#448a1b;" />
        </linearGradient>
    </defs>
`;

// Event listener para la tecla "Enter"
document
  .getElementById("task-input-field")
  .addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  });
