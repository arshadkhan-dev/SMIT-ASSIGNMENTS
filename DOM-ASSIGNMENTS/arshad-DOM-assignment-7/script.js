let form = document.getElementById("Form");
let list = document.getElementById("List");
let inputField = document.querySelector("input");
let count = 0;
let countOutput = document.getElementById("count");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let task = inputField.value;
  if (task === "") {
    alert("plz enter a task");
    return;
  }
  let li = document.createElement("li");
  let deleteBtn = document.createElement("button");
  let completeBtn = document.createElement("button");
  completeBtn.textContent = "Completed";
  deleteBtn.textContent = "Delete";
  li.textContent = task;

  deleteBtn.classList.add("deleteBtn");
  completeBtn.classList.toggle("completeBtn");

  li.append(deleteBtn, completeBtn);
  list.appendChild(li);
  count++;
  countOutput.textContent = `Task Count ${count}`;
  inputField.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.matches(".deleteBtn")) {
    event.target.parentElement.remove();
    count--;
    countOutput.textContent = `Task Count ${count}`;
  }
});

list.addEventListener("click", (event) => {
  if (event.target.matches(".completeBtn")) {
    event.target.parentElement.classList.toggle("completed");
  }
});

let clearBtn = document.getElementById("clear");

clearBtn.addEventListener("click", () => {
  list.remove();
  countOutput.textContent = 0;
});
