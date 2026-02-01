let color = prompt("Введите цвет фона (red, blue, green и т.д.)");

if (
  color === "red" ||
  color === "blue" ||
  color === "green" ||
  color === "yellow" ||
  color === "black" ||
  color === "grey" ||
  color === "pink"
) {
  document.body.style.backgroundColor = color;
  document.getElementById("title").innerText =
    "Фон изменён на " + color;
} else {
  document.getElementById("title").innerText =
    "Ошибка! Введите корректный цвет";
} 
