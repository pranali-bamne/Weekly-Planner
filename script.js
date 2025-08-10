document.querySelectorAll(".day").forEach(daySection => {
    const input = daySection.querySelector("input[type='text']");
    const button = daySection.querySelector("button");
    const ul = daySection.querySelector("ul");

    function addTask() {
        const taskText = input.value.trim();
        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const li = document.createElement("li");

        const taskContent = document.createElement("div");
        taskContent.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.addEventListener("change", function () {
            li.classList.toggle("completed");
        });

        const span = document.createElement("span");
        span.textContent = taskText;

        taskContent.appendChild(checkbox);
        taskContent.appendChild(span);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(taskContent);
        li.appendChild(deleteBtn);

        ul.appendChild(li);
        input.value = "";
    }

    button.addEventListener("click", addTask);
    input.addEventListener("keypress", function (e) {
        if (e.key === "Enter") addTask();
    });
});
