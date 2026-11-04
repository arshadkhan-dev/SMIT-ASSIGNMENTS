// Task 1
let Image = document.querySelector("#greenTea");
let imageSRC = Image.getAttribute("src");
console.log(imageSRC);

// Task 2
let Btn = document.querySelector("#changeImage");
Btn.addEventListener("click", function () {
  Image.setAttribute("src", "boxing.jpg");
});

// Task 3
let inputField = document.getElementById("inputField");
inputField.setAttribute("placeholder", "Enter your name");

// Task 4
let enableBtn = document.getElementById("enableInput");
let inputF = document.getElementById("disableAttr");
enableBtn.addEventListener("click", function () {
  inputF.removeAttribute("disabled");
});

// Task 5
let para = document.getElementById("paragraph");

console.log(para.hasAttribute("class"));

// Task 6
let Link1 = document.getElementById("link");
let linkBtn = document.getElementById("changeLink");

linkBtn.addEventListener("click", function () {
  Link1.setAttribute("src", "https://www.youtube.com/");
  Link1.textContent = "Youtube";
});
