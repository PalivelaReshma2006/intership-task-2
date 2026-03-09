/// Update Title
document.getElementById("titleBtn").addEventListener("click", function () {
    let newTitle = document.getElementById("titleInput").value.trim();
    if (newTitle !== "") {
        document.getElementById("projectTitle").innerText = newTitle;
        document.getElementById("titleInput").value = "";
    }
});

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let isValid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }

    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Enter valid email";
        isValid = false;
    }

    if (message === "") {
        document.getElementById("messageError").innerText = "Message is required";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMsg").innerText = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    }
});

// Add Task
document.getElementById("taskBtn").addEventListener("click", addTask);

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    if (taskText === "") return;

    let li = document.createElement("li");
    li.innerText = taskText;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}

// Enter Key Support
document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});