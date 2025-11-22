document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todoForm");
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    const themeToggle = document.getElementById("themeToggle");

   
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let darkMode = localStorage.getItem("darkMode") === "true";

    if (darkMode) {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

    
    
    function renderTasks() {
        list.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");

            
            const span = document.createElement("span");
            span.textContent = task.text;

            if (task.completed) span.classList.add("completed");

            span.addEventListener("click", () => toggleComplete(index));

            
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "action-btn edit-btn";
            editBtn.onclick = () => editTask(index);

            
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "action-btn delete-btn";
            deleteBtn.onclick = () => deleteTask(index);

            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);

            list.appendChild(li);
        });
    }

    
    function addTask(e) {
        e.preventDefault();
        const text = input.value.trim();
        if (text === "") return;

        tasks.push({ text, completed: false });

        saveTasks();
        renderTasks();
        input.value = "";
    }

    
    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    
    function toggleComplete(index) {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    }

   
    function editTask(index) {
        const newText = prompt("Edit task:", tasks[index].text);

        if (newText !== null && newText.trim() !== "") {
            tasks[index].text = newText.trim();
            saveTasks();
            renderTasks();
        }
    }

    
   
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");

        themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        localStorage.setItem("darkMode", isDark);
    });

    form.addEventListener("submit", addTask);

    renderTasks();
});
