

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const form = document.querySelector("#sumar-form");
const div = document.querySelector("#resultado-div");
const fechaIngreso = document.querySelector("#fechaIngreso");

form.addEventListener("change", (event) => {
  event.preventDefault();

  const fechaIngresoValue = fechaIngreso.value;
  div.textContent = `Fecha de ingreso: ${fechaIngresoValue}`;

});
