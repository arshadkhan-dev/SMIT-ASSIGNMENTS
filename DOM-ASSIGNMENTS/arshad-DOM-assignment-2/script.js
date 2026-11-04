// Task 1
let heading = document.getElementById("heading");
heading.textContent = "DOM Element selected by ID.";

// Task 2
let paras = document.getElementsByTagName("p");
paras[0].innerText = "First Paragraph Updated";

// Task 3
let btns = document.getElementsByClassName("btn");
btns[1].innerText = "Click Me";

// Task 4
let Heading = document.querySelector("#Heading");
Heading.style.color = "blue";

// Task 5
let items = document.querySelectorAll(".item");
for (let item of items) {
  item.style.color = "green";
}

// Task 6

let Para = document.querySelector(".stylePara");
Para.style.fontSize = "20px";
Para.style.color = "white";
Para.style.backgroundColor = "darkblue";
Para.style.padding = "15px";
