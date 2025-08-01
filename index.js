if (!localStorage.getItem("loggedInUser")) {
  window.location.href = "login.html";
}
// === Show today's date ===
const dateEl = document.getElementById("date");
if (dateEl) {
  dateEl.textContent = " " + new Date().toDateString();
}

// === Welcome Message ===
const welcomeEl = document.querySelector(".welcome h1");
let user = JSON.parse(localStorage.getItem("loggedInUser"));
if (welcomeEl && user) {
  welcomeEl.textContent = ` Welcome back to Task Pro ${user.username}!`;
}


// === Load tasks from localStorage ===
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// === Calculate Counts ===
let total = tasks.length;
let completed = tasks.filter(t => t.status.toLowerCase()==="completed").length;
let pending = total - completed;

// === Update DOM ===
 document.getElementById("total_tasks").textContent = total;
 document.getElementById("completed_tasks").textContent = completed;
 document.getElementById("pending_tasks").textContent = pending;

//  Show logout & hide signup
const signupLink = document.getElementById("signuplink");
const logoutBtn = document.getElementById("logoutBtn");

if (user) {
  logoutBtn.style.display = "inline";
  signupLink.style.display = "none";
}

//  Logout functionality
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  location.href = "login.html";
});
// === Task Search ===
document.getElementById("searchInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const query = e.target.value.trim();

    if (query !== "") {
      localStorage.setItem("taskSearchQuery", query.toLowerCase());
      window.location.href = "Tasks.html";
    } else {
      alert("Please enter a task title to search.");
    }
  }
});


