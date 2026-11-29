
const taskInput = document.querySelector('#newtask input');
const taskSection = document.querySelector('.tasks');
const addButton = document.querySelector('#push');

// Add task when Enter key is pressed
taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        createTask();
    }
});

// Add task when Add button is clicked
addButton.onclick = function () {
    createTask();
};

// Function to create a task
function createTask() {

    const taskText = taskInput.value.trim();

    if (taskText.length === 0) {
        alert("The task field is empty! Please add a task.");
        return;
    }

    // Create task container
    const task = document.createElement("div");
    task.className = "task";

    // Create label
    const label = document.createElement("label");
    label.className = "taskname";

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const taskName = document.createElement("p");
    taskName.textContent = taskText;

    // Mark task as completed
    checkbox.addEventListener("change", function () {
        updateTask(this);
    });

    // Add checkbox and text to label
    label.appendChild(checkbox);
    label.appendChild(taskName);

    // Create delete button
    const deleteButton = document.createElement("div");
    deleteButton.className = "delete";
    deleteButton.innerHTML = '<i class="uil uil-trash"></i>';

    // Delete task when clicked
    deleteButton.onclick = function () {
        task.remove();
    };

    // Add elements to task
    task.appendChild(label);
    task.appendChild(deleteButton);

    // Add task to task list
    taskSection.appendChild(task);

    // Clear input
    taskInput.value = "";
}

// Function to mark task as completed
function updateTask(task) {

    let taskItem = task.parentElement.lastElementChild;

    if (task.checked) {
        taskItem.classList.add("checked");
    } else {
        taskItem.classList.remove("checked");
    }
}
