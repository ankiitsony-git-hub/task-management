let habits = JSON.parse(localStorage.getItem("habits")) || [];


function getToday() {
  return new Date().toISOString().split("T")[0];
}


function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}


function addHabit() {
  const input = document.getElementById("habitInput");
  const name = input.value.trim();

  if (name === "") {
    alert("Enter a habit first!");
    return;
  }

  const newHabit = {
    id: Date.now(),
    name: name,
    streak: 0,
    lastCompleted: null
  };

  habits.push(newHabit);
  input.value = "";

  saveHabits();
  renderHabits();
}
function markDone(id) {
  const today = getToday();

  for (let habit of habits) {
    if (habit.id === id) {

     
      if (habit.lastCompleted === today) {
        alert("Already completed today!");
        return;
      }

      if (habit.lastCompleted) {
        const diffDays =
          (new Date(today) - new Date(habit.lastCompleted)) /
          (1000 * 60 * 60 * 24);

      
        if (diffDays === 1) {
          habit.streak++;
        }
        
        else {
          habit.streak = 1;
        }
      } else {
        habit.streak = 1;
      }

      habit.lastCompleted = today;
      break;
    }
  }

  saveHabits();
  renderHabits();
}

function deleteHabit(id) {
  habits = habits.filter(h => h.id !== id);
  saveHabits();
  renderHabits();
  alert("Do You Want To DElete This HAbit")
}

function renderHabits() {
  const table = document.getElementById("habitTable");
  table.innerHTML = "";

  const today = getToday();

  let completedCount = 0;
 

  
  let filteredHabits = habits.filter(habit => {
    const isDone = habit.lastCompleted === today;

    if (isDone) completedCount++;
   

    if (currentFilter === "all") return true;
    if (currentFilter === "completed") return isDone;
    if (currentFilter === "pending") return !isDone;
  });


  if (filteredHabits.length === 0) {
    table.innerHTML = `<div class="empty">No tasks found</div>`;
  }

  filteredHabits.forEach(habit => {
    const isDone = habit.lastCompleted === today;

    const row = document.createElement("div");
    row.className = "row" + (isDone ? " done" : "");

    row.innerHTML = `
      <div>${habit.name}</div>
      <div>${isDone ? "Done" : "Pending"}</div>

      <div class="actions">
        <button class="btnDone" onclick="markDone(${habit.id})">
          Done Today
        </button>
        <button class="btnDelete" onclick="deleteHabit(${habit.id})">
          Delete
        </button>
      </div>

      <div>
        <button class="btnEdit" onclick="editHabit(${habit.id})">
          Edit
        </button>
      </div>
    `;

    table.appendChild(row);
  });

 
  updateDashboard(completedCount);
}

function updateDashboard(completedToday) {
  document.getElementById("totalHabits").textContent = habits.length;
  document.getElementById("completedToday").textContent = completedToday;

  let successRate = 0;

  if (habits.length > 0) {
    successRate = Math.round(
      (completedToday / habits.length) * 100
    );
  }

  document.getElementById("successRate").textContent =
    successRate + "%";
}
document.addEventListener("DOMContentLoaded", renderHabits);

function editHabit(id) {
  const habit = habits.find(h => h.id === id);

  if (!habit) return;

  const newName = prompt("Edit your task:", habit.name);

  if (newName === null) return; 

  const trimmed = newName.trim();

  if (trimmed === "") {
    alert("Task name cannot be empty!");
    return;
  }

  habit.name = trimmed;

  saveHabits();
  renderHabits();
}


let currentFilter = "all";

function setFilter(filterType) {
  currentFilter = filterType;

 
  document.querySelectorAll(".filterBtn").forEach(btn =>
    btn.classList.remove("active")
  );

  event.target.classList.add("active");

  renderHabits();
}


