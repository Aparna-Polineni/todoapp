const API_URL = 'http://localhost:5000/api/todos';

document.addEventListener("DOMContentLoaded", fetchTodos);
document.getElementById("addBtn").addEventListener("click", addTodo);

async function fetchTodos() {
  try {
    const res = await fetch(API_URL);
    const todos = await res.json();
    renderTodos(todos);
  } catch (err) {
    console.error("Error fetching todos:", err);
  }
}

async function addTodo() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();
  if (!task) return;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text:task}),
    });
    taskInput.value = "";
    fetchTodos();
  } catch (err) {
    console.error("Error adding todo:", err);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  } catch (err) {
    console.error("Error deleting todo:", err);
  }
}

function renderTodos(todos) {
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${todo.text}
      <button onclick="deleteTodo('${todo._id}')">❌</button>
    `;
    todoList.appendChild(li);
  });
}
