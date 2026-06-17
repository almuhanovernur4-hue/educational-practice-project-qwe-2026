let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(list = tasks) {

    const table = document.getElementById("taskTable");

    table.innerHTML = "";

    list.forEach((task, index) => {

        table.innerHTML += `
        <tr>
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td class="${task.priority.toLowerCase()}">${task.priority}</td>
            <td>${task.status}</td>
            <td>${task.dueDate}</td>
            <td>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function addTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const priority = document.getElementById("priority").value;
    const status = document.getElementById("status").value;
    const dueDate = document.getElementById("dueDate").value;

    if (title === "") {
        alert("Enter task title");
        return;
    }

    tasks.push({
        title,
        description,
        priority,
        status,
        dueDate
    });

    saveTasks();
    renderTasks();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

function editTask(index) {

    let newTitle = prompt(
        "New title:",
        tasks[index].title
    );

    if (newTitle === null) return;

    let newDescription = prompt(
        "New description:",
        tasks[index].description
    );

    if (newDescription === null) return;

    let newPriority = prompt(
        "Priority (High / Medium / Low):",
        tasks[index].priority
    );

    if (newPriority === null) return;

    let newStatus = prompt(
        "Status (Pending / In Progress / Completed):",
        tasks[index].status
    );

    if (newStatus === null) return;

    tasks[index].title = newTitle;
    tasks[index].description = newDescription;
    tasks[index].priority = newPriority;
    tasks[index].status = newStatus;

    saveTasks();
    renderTasks();
}

function searchTasks() {

    const text = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(text) ||
        task.description.toLowerCase().includes(text)
    );

    renderTasks(filtered);
}

function filterTasks() {

    const priority =
        document.getElementById("filterPriority").value;

    const status =
        document.getElementById("filterStatus").value;

    let filtered = tasks;

    if (priority !== "All") {
        filtered = filtered.filter(task =>
            task.priority === priority
        );
    }

    if (status !== "All") {
        filtered = filtered.filter(task =>
            task.status === status
        );
    }

    renderTasks(filtered);
}

renderTasks();