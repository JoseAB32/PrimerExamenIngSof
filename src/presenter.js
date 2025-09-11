import { validarFechas, montoTotal } from "./estacionamiento.js";

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const form = document.querySelector("#sumar-form");
const div = document.querySelector("#resultado-div");
const fechaIngreso = document.querySelector("#fechaIngreso");
const fechaSalida = document.querySelector("#FechaSalida");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fechaIngresoValue = fechaIngreso.value;
  const fechaSalidaValue = fechaSalida.value;
  div.textContent = "El precio a pagar es: " + montoTotal(fechaIngresoValue, fechaSalidaValue);

});
