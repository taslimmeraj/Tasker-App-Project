// Create Task
// Delete Task
// Complete Task
// Total task

const form = document.getElementById("taskForm"); //Means Full Form
const input = document.getElementById("taskInput"); // Means Input Field
const taskList = document.getElementById("taskList"); // Means Full ul
const totalTasks = document.getElementById("totalTasks");

function updateTotal() {
  totalTasks.textContent = taskList.children.length;
}

function createTask(taskText) {
  const li = document.createElement("li"); // Full li
  const span = document.createElement("span"); // Full span
  const actions = document.createElement("div");
  actions.className = "actions";

  span.textContent = taskText;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.classList = "done-btn";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList = "delete-btn";

  // Delete Task
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateTotal();
  });

  //Complete Task
  doneBtn.addEventListener("click", () => {
    span.classList.toggle("completed");
    
  });

   // Edit Task 
  editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
      span.contentEditable = true;
      span.focus();
      editBtn.textContent = "Save";
    } else {
      if (span.textContent.trim() === "") {
        alert("Task cannot be empty!");
        span.focus();
        return;
      }
      span.contentEditable = false;
      editBtn.textContent = "Edit";
    }
  });

  li.appendChild(span);
  li.appendChild(actions);
  

  actions.appendChild(doneBtn);
   actions.appendChild(deleteBtn);
  actions.appendChild(editBtn);
 

  taskList.appendChild(li);
  updateTotal();
}

//Add Task
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = input.value;

  createTask(taskText);
  input.value = "";
});

//Create Task
