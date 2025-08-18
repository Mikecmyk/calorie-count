const form = document.getElementById("food-form");
const foodNameInput = document.getElementById("food-name");
const foodCaloriesInput = document.getElementById("food-calories");
const foodList = document.getElementById("food-list");
const totalCaloriesEl = document.getElementById("total-calories");
const resetBtn = document.getElementById("reset-btn");

let foods = JSON.parse(localStorage.getItem("foods")) || [];

function saveFoods() {
  localStorage.setItem("foods", JSON.stringify(foods));
}

function renderFoods() {

  foodList.innerHTML = "";

  let total = 0;

  foods.forEach((food, index) => {
    total += food.calories;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${food.name} - ${food.calories} cal</span>
      <button class="delete-btn" data-index="${index}">X</button>
    `;
    foodList.appendChild(li);
  });

  totalCaloriesEl.textContent = total;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = foodNameInput.value.trim();
  const calories = parseInt(foodCaloriesInput.value.trim());

  if (name && !isNaN(calories)) {
    foods.push({ name, calories });
    saveFoods(); 
    renderFoods();

    foodNameInput.value = "";
    foodCaloriesInput.value = "";
  }
});

foodList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = e.target.getAttribute("data-index");
    foods.splice(index, 1);
    saveFoods();
    renderFoods();
  }
});

resetBtn.addEventListener("click", () => {
  foods = [];
  localStorage.removeItem("foods");
  renderFoods();
});

window.addEventListener("DOMContentLoaded", renderFoods);
