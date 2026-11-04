// task 1

let heading = document.getElementById("heading");
heading.textContent = "Welcome to JavaScript DOM.";

// task 2

let para = document.getElementById("para");
let btn = document.getElementById("btn");

function changeText() {
  para.textContent = "Paragraph text changed.";
}

// task 3

let body = document.querySelector("body");
function changeBackground() {
  body.style.backgroundColor = "lightblue";
}

// task 4

function showAlert() {
  alert("DOM is working");
}

// task 5

let result = document.getElementById("result");
let inputField = document.querySelector("input");

function updateText() {
  result.textContent = inputField.value;
}
