// Task 1
let para = document.getElementById("para");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  para.classList.add("highlight");
});

// Task 2
let btn2 = document.getElementById("btn2");
btn2.addEventListener("click", function () {
  para.classList.remove("highlight");
});

// Task 3
let btn3 = document.getElementById("btn3");
btn3.addEventListener("click", function () {
  para.classList.toggle("highlight");
});

// Task 4

// let check = para.classList.contains("highlight");
// if (check === true) {
//   alert("class exists");
// } else {
//   alert("class not exists");
// }

// Task 5

let buyBtn = document.getElementById("btn4");
buyBtn.addEventListener("click", function () {
  buyBtn.classList.toggle("active-btn");
});

// Task 6
let body = document.querySelector("body");
let modeBtn = document.getElementById("btn5");
modeBtn.addEventListener("click", function () {
  body.classList.toggle("dark-mode");
});
