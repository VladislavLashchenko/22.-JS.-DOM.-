
// Завдання 1
document.getElementById("clicker").addEventListener("click", function() {
  alert("Привіт тобі, клацальщик!");
});

// Завдання 2
document.getElementById("addButtonLink").addEventListener("click", function(e) {
  e.preventDefault();
  const newButton = document.createElement("button");
  newButton.textContent = "Нова кнопка";
  document.getElementById("buttonContainer").appendChild(newButton);
  this.remove(); // посилання зникає після створення кнопки
});

// Завдання 3
document.getElementById("toggleLamp").addEventListener("click", function() {
  const lamp = document.getElementById("lamp");
  lamp.style.background = "yellow";
  lamp.style.borderColor = "white";
});
