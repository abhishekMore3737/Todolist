// Select DOM Elements
const input = document.getElementById('todo-input');
const addbtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// Load todos from localStorage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save todos
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Create todo DOM node
function createTodoNode(todo, index) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;

  const textSpan = document.createElement('span');
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8px";

  if (todo.completed) {
    textSpan.style.textDecoration = todo.completed? "line-through":"";
  }

  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    textSpan.style.textDecoration = checkbox.checked ? "line-through" : "none";
    saveTodos();
  });

  // Edit todo on double click
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo", todo.text);
    if (newText !== null && newText.trim() !== "") {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = "Delete";
  delBtn.addEventListener('click', () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);

  return li;
}

// Render list
function render() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

// Add todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, completed: false });
  input.value = '';
  render();
  saveTodos();
}

addbtn.addEventListener("click", addTodo);
input.addEventListener('keydown',(e)=>{
    if(e.key =='Enter'){
        addTodo()
}

})
render();
