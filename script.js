const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.classList.toggle("completed", todo.completed);

    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${todo.text}</span>
      <button onclick="deleteTodo(${index})">✖</button>
    `;

    list.appendChild(li);
  });
}

function addTodo(e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;

  todos.push({ text, completed: false });
  saveAndRender();
  input.value = "";
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveAndRender();
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

form.addEventListener("submit", addTodo);
renderTodos();
