let main = document.querySelector("#main");
let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let div = document.querySelector("#clr");

btn.addEventListener("click", function () {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);
  let op = 0.3;

  main.style.backgroundColor = `rgb(${red}, ${green}, ${blue}, ${op})`;
  div.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
  h1.innerHTML = `rgb(${red}, ${green}, ${blue})`;
  
});