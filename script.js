const columns = document.querySelectorAll(".column");
const monthSelect = document.getElementById("monthSelect");
const monthTitle = document.getElementById("monthTitle");

const months = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember"
];

// Populate month select
months.forEach(month => {
  const option = document.createElement("option");
  option.value = month;
  option.textContent = month;
  monthSelect.appendChild(option);
});

monthSelect.value = months[new Date().getMonth()];
monthTitle.textContent = monthSelect.value;

monthSelect.addEventListener("change", () => {
  monthTitle.textContent = monthSelect.value;
  render();
});

function getGoals(type) {
  return JSON.parse(localStorage.getItem(monthSelect.value + "-" + type)) || [];
}

function saveGoals(type, data) {
  localStorage.setItem(monthSelect.value + "-" + type, JSON.stringify(data));
}

function render() {
  columns.forEach(column => {
    const type = column.dataset.type;
    const goalList = column.querySelector(".goal-list");
    goalList.innerHTML = "";

    const goals = getGoals(type);

    goals.forEach((goal, index) => {
      const card = document.createElement("div");
      card.className = "goal-card";
      if (goal.completed) card.classList.add("completed");

      card.innerHTML = `
     <label>
     <input type="checkbox" ${goal.completed ? "checked" : ""}>
     ${goal.text}
     </label>
     <small>Mark as complete</small>
     <button class="delete-btn">Hapus</button>
     `;

      card.querySelector("input").addEventListener("change", (e) => {
        goals[index].completed = e.target.checked;
        saveGoals(type, goals);
        render();
      });

     card.querySelector(".delete-btn").addEventListener("click", () => {
     goals.splice(index, 1);
     saveGoals(type, goals);
     render();
     });

      goalList.appendChild(card);
    });
  });
}

// Add goal
columns.forEach(column => {
  const type = column.dataset.type;
  const addBtn = column.querySelector(".add-btn");

  addBtn.addEventListener("click", () => {
    const text = prompt("Masukkan goal baru:");
    if (!text) return;

    const goals = getGoals(type);
    goals.push({ text, completed: false });
    saveGoals(type, goals);
    render();
  });
});

render();




