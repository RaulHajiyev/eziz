let tasks = [];
let taskCounter = 1;
let ascending = true;

const input = document.querySelector(".input-field");
const addBtn = document.querySelector(".btn-add");
const sortBtn = document.querySelector(".btn-sort");
const taskList = document.querySelector(".list-tasks");
const clearIcon = document.querySelector(".icon-clear");
const clearIcon2 = document.querySelector(".icon-clear-alt");
const sortIcon = document.querySelector(".sort-default");
const sortIconBlack = document.querySelector(".sort-black");

addBtn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    tasks.push({
      id: taskCounter,
      text: input.value,
    });
    taskCounter++;
    input.value = "";
    renderList();
  }
});

sortBtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    return;
  }

  if (ascending) {
    tasks.sort((a, b) => a.text.localeCompare(b.text));
  } else {
    tasks.sort((a, b) => b.text.localeCompare(a.text));
  }

  ascending = !ascending;

  if (ascending) {
    sortIcon.src = "image/Group 74.png";
    sortIconBlack.src = "image/Group 34.png";
  } else {
    sortIcon.src = "image/Group 90.png";
    sortIconBlack.src = "image/Group 91.png";
  }

  renderList();
});

clearIcon.addEventListener("click", () => {
  input.value = "";
});

clearIcon2.addEventListener("click", () => {
  input.value = "";
});

function renderList() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.classList.remove("visible");
    return;
  }

  taskList.classList.add("visible");

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.value = task.id;

    const deleteIcon1 = document.createElement("img");
    deleteIcon1.src = "image/Group 74.png";
    deleteIcon1.className = "icon-delete";

    const deleteIcon2 = document.createElement("img");
    deleteIcon2.src = "image/Group 70.png";
    deleteIcon2.className = "icon-delete-alt";

    deleteIcon1.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderList();
    });

    deleteIcon2.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderList();
    });

    li.appendChild(deleteIcon1);
    li.appendChild(deleteIcon2);
    taskList.appendChild(li);
  });
}
