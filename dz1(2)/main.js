let color = prompt("Введите цвет светофора (Красный, Желтый, Зеленый)");

let red = document.querySelector(".red");
let yellow = document.querySelector(".yellow");
let green = document.querySelector(".green");
let text = document.getElementById("text");

red.style.background = "gray";
yellow.style.background = "gray";
green.style.background = "gray";

if (color === "Красный") {
  red.style.background = "red";
  text.innerText = "STOP";
} else if (color === "Желтый") {
  yellow.style.background = "yellow";
  text.innerText = "WAIT";
} else if (color === "Зеленый") {
  green.style.background = "green";
  text.innerText = "GO";
} else {
  text.innerText = "Ошибка! Введите корректный цвет";
}
