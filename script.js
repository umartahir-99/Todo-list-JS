// Get elements
const titleInput = document.getElementById('todo-title');
const locationInput = document.getElementById('todo-location');
const textInput = document.getElementById('todo-text');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Store todos in memory
let todos = [];
let editingId = null;

// Load todos from localStorage on page load
function loadTodos() {
  const savedTodos = localStorage.getItem('todos');
  if (savedTodos) {
    todos = JSON.parse(savedTodos);
  }
  renderTodos();
}

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Add or update todo function
function addTodo() {
  const title = titleInput.value.trim();
  const location = locationInput.value.trim();
  const text = textInput.value.trim();

  if (title === '' || location === '' || text === '') {
    alert('Please fill in all fields');
    return;
  }

  if (editingId !== null) {
    // Update existing todo
    const todoIndex = todos.findIndex(todo => todo.id === editingId);
    if (todoIndex !== -1) {
      todos[todoIndex] = {
        id: editingId,
        title,
        location,
        text
      };
    }
    editingId = null;
    addBtn.textContent = 'Add';
    addBtn.classList.remove('bg-green-600', 'hover:bg-green-800');
    addBtn.classList.add('bg-blue-600', 'hover:bg-blue-800');
  } else {
    // Add new todo
    const todo = {
      id: Date.now(),
      title,
      location,
      text
    };
    todos.push(todo);
  }

  saveTodos();
  renderTodos();
  clearInputs();
}

// Render todos
function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    todoList.innerHTML = '<li class="text-gray-500 text-center">No todos yet</li>';
    return;
  }

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'border border-gray-200 rounded p-4 mb-3 bg-gray-50 hover:bg-gray-100 transition-colors';
    li.innerHTML = `
      <div class="flex justify-between items-start">
        <div class="flex-1">
          <h3 class="font-bold text-lg text-blue-700">${todo.title}</h3>
          <p class="text-sm text-gray-600 mt-1">📍 ${todo.location}</p>
          <p class="text-gray-800 mt-2">${todo.text}</p>
        </div>
        <div class="flex gap-2 ml-4">
          <button 
            onclick="editTodo(${todo.id})" 
            class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors"
          >
            Edit
          </button>
          <button 
            onclick="deleteTodo(${todo.id})" 
            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    `;
    todoList.appendChild(li);
  });
}

// Edit todo
function editTodo(id) {
  const todo = todos.find(todo => todo.id === id);
  if (todo) {
    titleInput.value = todo.title;
    locationInput.value = todo.location;
    textInput.value = todo.text;
    editingId = id;
    addBtn.textContent = 'Update';
    addBtn.classList.remove('bg-blue-600', 'hover:bg-blue-800');
    addBtn.classList.add('bg-green-600', 'hover:bg-green-800');
    titleInput.focus();
  }
}

// Delete todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

// Clear inputs
function clearInputs() {
  titleInput.value = '';
  locationInput.value = '';
  textInput.value = '';
}

// Event listeners
addBtn.addEventListener('click', addTodo);

// Allow Enter key to add todo
[titleInput, locationInput, textInput].forEach(input => {
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  });
});

// Load todos when page loads
loadTodos();