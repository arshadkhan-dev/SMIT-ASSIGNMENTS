// Task 1
let btn1 = document.getElementById("btn1");
btn1.addEventListener("click", function () {
  alert("Button clicked successfully");
});

// Task 2
let para = document.getElementById("para");
let changeBtn = document.getElementById("btn2");
changeBtn.addEventListener("click", function () {
  para.textContent = "Text Updated Successfully.";
});

// Task 3
let changeBgBtn = document.getElementById("btn3");
let body = document.querySelector("body");
changeBgBtn.addEventListener("click", function () {
  body.style.backgroundColor = "yellow";
});

// Task 4

let inputField = document.getElementById("inputField");
let para2 = document.getElementById("para-2");

inputField.addEventListener("input", function () {
  para2.textContent = inputField.value;
});

// Task 5
let box = document.querySelector(".box");
box.addEventListener("mouseover", function () {
  box.style.backgroundColor = "green";
});
box.addEventListener("mouseleave", function () {
  box.style.backgroundColor = "white";
});

// Task 6
let btn4 = document.getElementById("btn-4");
btn4.addEventListener("dblclick", function () {
  alert("Double Clicked Detected");
});
