// Task 1
let inputField = document.querySelector("input");
let saveBtn = document.getElementById("saveDataBtn");

saveBtn.addEventListener("click", () => {
  let name = inputField.value;
  localStorage.setItem("Name", name);
});

// Task 2

let result = document.getElementById("result");
result.textContent = localStorage.getItem("Name");

// Task 3 update saved data

saveBtn.addEventListener("click", () => {
  let name = inputField.value;
  localStorage.setItem("Name", name);
  result.textContent = localStorage.getItem("Name");
});

// Task 4 Remove Data
let removeBtn = document.getElementById("removeData");

removeBtn.addEventListener("click", () => {
  localStorage.removeItem("Name");
  result.textContent = "";
});

// Task 5 Dark Mode

let darkModeBtn = document.getElementById("darkMode");
let body = document.querySelector("body");

if (localStorage.getItem("theme") === "dark") {
  body.classList.add(".dark");
}

darkModeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (localStorage.getItem("theme") === "dark") {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// Task 6 clear All storage

let clearBtn = document.getElementById("clear");

clearBtn.addEventListener("click", () => {
  localStorage.clear();
});
