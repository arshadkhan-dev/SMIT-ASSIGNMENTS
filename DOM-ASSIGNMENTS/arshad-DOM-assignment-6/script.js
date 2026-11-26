// Task1
// let form = document.getElementById("Form");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   alert("form submitted successfully");
//   document.querySelector("input").value = "";
// });

// Task2

// let form = document.getElementById("Form");
// let inputField = document.querySelector("input");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   let name = inputField.value.trim();
//   if (name === "") {
//     alert("Name is required");
//   } else {
//     alert("form submitted successfully");
//     inputField.value = "";
//   }
// });

// Task3

// let form = document.getElementById("Form");
// let inputField = document.querySelector("input");
// let emailField = document.querySelector("#email");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   let email = emailField.value.trim()
//   if (!email.includes("@")) {
//     alert("invalid email");
//   } else {
//     alert("form submitted successfully");
//     emailField.value = "";
//   }
// });

// Task 4

// let form = document.getElementById("Form");
// let passwordField = document.querySelector("#password");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   let password = passwordField.value;
//   if (password.length < 6) {
//     alert("password must be atleast six characters long");
//   } else {
//     alert("form submitted successfully");
//   }
//   form.reset();
// });

// Task 5

// let form = document.getElementById("Form");
// let passwordField = document.querySelector("#password");
// let result = document.getElementById("result");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   let password = passwordField.value;
//   if (password.length < 6) {
//     result.textContent = "password must be atleast six characters long";
//   } else {
//     alert("form submitted successfully");
//     result.textContent = "";
//     form.reset();
//   }
// });

// Task 6

let form = document.getElementById("Form");
let resetBtn = document.querySelector("#restBtn");

resetBtn.addEventListener("click", (event) => {
  form.reset();
});
