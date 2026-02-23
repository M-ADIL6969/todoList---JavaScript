const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let editTodo = null;

// Load Todos When Page Opens
const loadTodos = () => {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.forEach((todo) => {
    createTodoElement(todo);
  });
};

// Create Todo Element
const createTodoElement = (todo) => {
  const li = document.createElement("li");
  const p = document.createElement("p");
  p.innerText = todo;

  li.appendChild(p);

  // Edit Button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.classList.add("btn", "editBtn");

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Remove";
  deleteBtn.classList.add("btn", "deleteBtn");

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
};

// Add Todo
const addTodo = () => {
  const inputText = inputBox.value.trim();

  if (inputText.length <= 0) {
    alert("You Must Write Something in your Todo");
    return;
  }

  if (addBtn.value === "Edit") {
    editTodo.target.previousElementSibling.innerText = inputText;

    updateLocalTodos();

    addBtn.value = "Add";
    inputBox.value = "";
  } else {
    createTodoElement(inputText);

    saveLocalTodos(inputText);

    inputBox.value = "";
  }
};

// Update / Delete Todo
const updateTodo = (e) => {
  if (e.target.innerText === "Remove") {
    e.target.parentElement.remove();

    updateLocalTodos();
  }

  if (e.target.innerText === "Edit") {
    inputBox.value = e.target.previousElementSibling.innerText;

    inputBox.focus();

    addBtn.value = "Edit";

    editTodo = e;
  }
};

// Save Todo
const saveLocalTodos = (todo) => {
  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.push(todo);

  localStorage.setItem("todos", JSON.stringify(todos));
};

// Update LocalStorage
const updateLocalTodos = () => {
  const allTodos = document.querySelectorAll("#todoList li");

  const todos = [];

  allTodos.forEach((li) => {
    todos.push(li.querySelector("p").innerText);
  });

  localStorage.setItem("todos", JSON.stringify(todos));
};

// Events
addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click", updateTodo);

// Run on Start
loadTodos();
