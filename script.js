let tasks = [];

function addTask() {

    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>

            <div class="action-btns">

                <button class="update-btn" onclick="updateTask(${index})">
                    Update
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

function updateTask(index) {

    const newTask = prompt("Update Task", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index] = newTask.trim();

        displayTasks();

    }

}

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();

}