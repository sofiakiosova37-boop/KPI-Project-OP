"use strict";

const G = 6.67430e-11;

document.getElementById("calculateBtn").addEventListener("click", () => {
  const massInput = document.getElementById("mass").value.replace(/\s+/g, '');
  const radiusInput = document.getElementById("radius").value.replace(/\s+/g, '');

  const mass = parseFloat(massInput);
  const radiusKm = parseFloat(radiusInput);

  const resultElem = document.getElementById("result");

  if (isNaN(mass) || isNaN(radiusKm) || mass <= 0 || radiusKm <= 0) {
    resultElem.textContent = "Будь ласка, введіть коректні позитивні числа!";
    resultElem.style.color = "red";
    return;
  }

  const radius = radiusKm * 1000; 
  const g = (G * mass) / (radius ** 2);

  resultElem.textContent = `Гравітація на планеті: ${g.toFixed(2)} м/с²`;
  resultElem.style.color = "green";
});



document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("mass").value = "";
  document.getElementById("radius").value = "";
  const resultElem = document.getElementById("result");

  resultElem.textContent = "";
  resultElem.style.color = "black";

  console.log("Дані скинуто");
});
