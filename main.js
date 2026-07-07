

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

document.addEventListener("DOMContentLoaded", loadTasks)

function loadTasks() {
  // getting old tasks from localStorage

  const tasks = getTasksFromLocalStorage()

  tasks.forEach(task => {
    addTaskToDOM(task)
  })

}

// adding submit

todoForm.addEventListener("submit", addTask);

function addTask(e) {
  e.preventDefault();

  const taskText = todoInput.value.trim();

  // console.log(taskText);
  // console.log(new Date(Date.now()).getFullYear())

  if (taskText !== "") {
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    // adding to the dom
    addTaskToDOM(task);
    saveTaskToLocalStorage(task);
  }
  todoInput.value= "";
}

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.className = `todo-item ${task.completed ? "completed" : "" }`;
  li.dataset.id = task.id;

  li.innerHTML = `<input type="checkbox" class="complete-checkbox" ${task.completed ? "checked" : ""}>
    <span class="task">${task.text}</span>
    <button class="edit-btn">Edit</button>
    <button class="delet-btn">Delet</button>`;

   todoList.appendChild(li);

   attachEventListeners(li, task);
}

function attachEventListeners(li, task) {

  const deleteBtn = li.querySelector(".delet-btn")
  const EditBtn = li.querySelector(".edit-btn")
  const checkbox = li.querySelector(".complete-checkbox")

  deleteBtn.addEventListener("click", function() {
    handleDelete(task.id, li)
    // meshan task.id waa dhihi kartaa 
  })

  EditBtn.addEventListener("click", function() {
    handleEdit(task.id , li)
  })

  checkbox.addEventListener("change", function() {
    ToggleTaskCompletion(task.id,li,checkbox.checked)
  })
}

function handleEdit(taskid,li) {
    const taskSpan = li.querySelector(".task")
    
    const newTaskText = prompt("Edit your task:", taskSpan.textContent)

    if(newTaskText !== null && newTaskText.trim() !== "") {
      // update to local storage
      updateTask(taskid,newTaskText)
      // update to dom
      taskSpan.textContent = newTaskText;
    }
}

function handleDelete(id,li) {
  let tasks = getTasksFromLocalStorage()
  tasks = tasks.filter(task => task.id != id);

  localStorage.setItem("tasks" , JSON.stringify(tasks));

  li.remove();
}

function updateTask(id,newTaskText) {
  const tasks = getTasksFromLocalStorage();
  const task = tasks.find(task =>task.id == id)

  if(task) {
    task.text= newTaskText
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }
}

function ToggleTaskCompletion(taskid, li, isCompleted) {
  const tasks = getTasksFromLocalStorage();
  const task = tasks.find(task => task.id = taskid)

  if(task) {
    task.completed = isCompleted;
    localStorage.setItem("tasks", JSON.stringify(tasks))
    li.classList.toggle("completed", isCompleted)
  }
}


function saveTaskToLocalStorage(task){

  const oldTasks = getTasksFromLocalStorage();

  // const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  oldTasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(oldTasks));
  
}


function getTasksFromLocalStorage() {
   const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    return oldTasks;
}