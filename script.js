const addButton = document.getElementById("add-task");
const taskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");
const taskCategory = document.getElementById("task-category");

// --- NOWE: wspólny zestaw handlerów dla każdego <li> ---
function attachHandlers(li) {
  // Usuń (zatrzymujemy propagację, żeby nie dodało fajki)
  li.querySelector(".delete").addEventListener("click", function (event) {
    event.stopPropagation();
    li.remove();
    saveTasks(); // zapis po usunięciu
  });

  // Kliknięcie w zadanie – dodaj/usuń zieloną fajkę
  li.addEventListener("click", function () {
    const existingCheck = li.querySelector(".checkmark");
    if (existingCheck) {
      existingCheck.remove();
    } else {
      const check = document.createElement("span");
      check.textContent = " ✔️";
      check.classList.add("checkmark");
      check.style.color = "green";
      li.appendChild(check);
    }
    saveTasks(); // zapis po zmianie stanu
  });
}

// --- NOWE: zapis/odczyt z localStorage, bez mieszania z HTML ---
// zapisujemy: [{ text, category, completed }]
function saveTasks() {
  const data = [];
  document.querySelectorAll("#task-list li").forEach((li) => {
    data.push({
      text: li.dataset.text,
      category: li.dataset.category,
      completed: !!li.querySelector(".checkmark"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(data));
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("tasks") || "[]");
  data.forEach(({ text, category, completed }) => {
    const li = document.createElement("li");
    li.innerHTML = `${category} ${text} <button class="delete">Usuń</button>`;
    // zapisz „prawdziwe” dane w data-* (prosto i czytelnie)
    li.dataset.text = text;
    li.dataset.category = category;

    attachHandlers(li);

    if (completed) {
      const check = document.createElement("span");
      check.textContent = " ✔️";
      check.classList.add("checkmark");
      check.style.color = "green";
      li.appendChild(check);
    }

    taskList.appendChild(li);
  });
}

// --- TWÓJ KOD dodawania, z drobnymi dopiskami (data-* + saveTasks) ---
addButton.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  const categoryIcon = taskCategory.value;

  if (taskText !== "") {
    const li = document.createElement("li");
    li.innerHTML = `${categoryIcon} ${taskText} <button class="delete">Usuń</button>`;

    // zapamiętujemy dane tego zadania w atrybutach data-*
    li.dataset.text = taskText;
    li.dataset.category = categoryIcon;

    attachHandlers(li); // podpinamy eventy

    taskList.appendChild(li);
    taskInput.value = "";

    saveTasks(); // zapis po dodaniu
  }
});

// wczytaj zapisane zadania po otwarciu strony
window.addEventListener("DOMContentLoaded", loadTasks);