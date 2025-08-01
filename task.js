if (!localStorage.getItem("loggedInUser")) {
  window.location.href = "login.html";
}
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null; //  To track editing task


function showForm() {
  document.getElementById("taskForm").style.display = "block";
}
// block past dates
  document.addEventListener("DOMContentloaded",()=>{
  const today= new Date().toISOString().split("T")[0];
  document.getElementById("dueDate").setAttribute("min", today);
  displayTasks();
  updateHomeCounts();

});
function addTask() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const dueDate = document.getElementById("dueDate").value;
  const status = document.getElementById("status").value.toLowerCase()
  if (title === "" || dueDate === "") {
    alert("Title and Due Date are required!");
    return;
  }
  const today = new Date().toISOString().split("T")[0];
  if (dueDate < today) {
    alert("You cannot select a past due date!");
    return;
  }
  const task = { title, description, dueDate, status };

  if (editIndex !== null) {
    tasks[editIndex] = task; //  Update existing
    editIndex = null;
  } else{
   tasks.push({
  title,
  description,
  dueDate,
  status //  status is string: "Completed" or "Pending"
});
}
 localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
  clearForm();
  updateHomeCounts();
}
function editTask(index) {
  const task = tasks[index];
  document.getElementById("title").value = task.title;
  document.getElementById("description").value = task.description;
  document.getElementById("dueDate").value = task.dueDate;
  document.getElementById("status").value = task.status;
  editIndex = index; //  Mark task for editing
  showForm();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
  updateHomeCounts();
}
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("status").value = "";
  document.getElementById("taskForm").style.display = "none";
  editIndex=null;
}
function displayTasks() {
  const tbody = document.getElementById("taskTableBody");
  tbody.innerHTML = "";
  tasks.forEach((task, index) => {
    const row = `<tr>
      <td>${task.title}</td>
      <td>${task.description}</td>
      <td>${task.dueDate}</td>
      <td>${task.status}</td>
      <td>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}
function updateHomeCounts() {
  const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const total = allTasks.length;
  const completed = allTasks.filter(t => t.status.toLowerCase() === "completed").length;
  const pending = allTasks.filter(t => t.status.toLowerCase() === "pending").length;

  const totalEl = document.getElementById("total_tasks");
  const completedEl = document.getElementById("completed_tasks");
  const pendingEl = document.getElementById("pending_tasks");

  if (totalEl) totalEl.textContent = total;
  if (completedEl) completedEl.textContent = completed;
  if (pendingEl) pendingEl.textContent = pending;
}

function displayTasks(filteredTasks = tasks) {
  const tbody = document.getElementById("taskTableBody");
  tbody.innerHTML = "";

  if (filteredTasks.length === 0) {
    tbody.innerHTML = "<tr><td colspan='5'>No matching tasks found.</td></tr>";
    return;
  }

  filteredTasks.forEach((task, index) => {
    const row = `<tr>
      <td>${task.title}</td>
      <td>${task.description}</td>
      <td>${task.dueDate}</td>
      <td>${task.status}</td>
      <td>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

// === Handle Search Query ===
let searchQuery = localStorage.getItem("taskSearchQuery");
if (searchQuery) {
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery)
  );
  displayTasks(filteredTasks);
  localStorage.removeItem("taskSearchQuery");
} else {
  displayTasks(tasks);
}