const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "index.html";
}

document.getElementById("userEmail").innerText = currentUser.email;

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

function addTask() {
  const title = document.getElementById("taskTitle").value;

  if (!title) return;

  let todos = getTodos();

  const newTask = {
    id: Date.now().toString(),
    title,
    
    isCompleted: false,userId: currentUser.id
  };

  todos.push(newTask);
  saveTodos(todos);

  document.getElementById("taskTitle").value = "";
  renderTasks();
}


function deleteTask(id) {
  let todos = getTodos().filter(t => t.id !== id);
  saveTodos(todos);
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let todos = getTodos().filter(t => t.userId === currentUser.id);

  todos.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <span>${task.title}</span>
      <div>
        <button onclick="toggleTask('${task.id}')">✔</button>
        <button onclick="deleteTask('${task.id}')">✖</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

renderTasks();
