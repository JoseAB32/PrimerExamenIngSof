import { validarFechas, montoTotal } from "./estacionamiento.js";


const form = document.querySelector("#sumar-form");
const total = document.querySelector("#total-div");
const validacion = document.querySelector("#validacion-div");
const fechaIngreso = document.querySelector("#fechaIngreso");
const fechaSalida = document.querySelector("#FechaSalida");
const ticketPerdido = document.querySelector("#ticketPerdido");

ticketPerdido.addEventListener("change", () => {
  Array.from(form.elements).forEach(el => {
    if (el.type !== "submit") {   
      el.disabled = ticketPerdido.checked;
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fechaIngresoValue = fechaIngreso.value;
  const fechaSalidaValue = fechaSalida.value;

  if (ticketPerdido.checked) {
    validacion.textContent = "Fechas correctas";
  } else {
    validacion.textContent = validarFechas(fechaIngresoValue, fechaSalidaValue);
  }

  if (validacion.textContent === "Fechas correctas") {
    total.textContent = `REPORTE: ${montoTotal(fechaIngresoValue, fechaSalidaValue, ticketPerdido.checked)} Bs.`;
    total.style.whiteSpace = "pre-line";                 
    total.textContent = `Total a pagar:\n${cad} Bs.`;    
  } 
});
