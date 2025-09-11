function validarFechas(fechaIngreso, fechaSalida) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    if (salida >= ingreso) {
        return "Fechas correctas";
    }
    return "Error: La fecha de salida no puede ser anterior a la fecha de ingreso";  
}

function calcularHoras(ingreso, salida) {
    let horasNocturnas = 0;
    let horasDiurnas = 0;

    let actual = new Date(ingreso);

    while (actual < salida) { //Ya maneja los minutos al comparar la fehca en total, no solo la hora
        let hora = actual.getHours();
        if (hora >= 22 || hora < 6) {
            horasNocturnas++;
        } else {
            horasDiurnas++;
        }
        actual.setHours(actual.getHours() + 1);
    }

    return { horasNocturnas, horasDiurnas };
}

function montoDia(horasDiurnas, horasNocturnas) {
    let total = (horasDiurnas * 10) + (horasNocturnas * 6);
    if(total > 50) {
        return 50;
    } else {
        return total;
    }

}

function montoTotal(fechaIngreso, fechaSalida, ticketPerdido = false) {
  const ingreso = new Date(fechaIngreso);
  const salida = new Date(fechaSalida);
  if (ticketPerdido) {
    return "Por Perdida de Ticket: 80";
  }
  let actual = new Date(ingreso);
  let cadena = "";
  let total = 0;
  let mismoDia = ingreso.toDateString() === salida.toDateString();

  while (actual < salida) {
    let inicioDia = new Date(actual);
    inicioDia.setHours(0, 0, 0, 0);
    let finDia = new Date(inicioDia);
    finDia.setHours(23, 59, 59, 999);
    if (finDia > salida) finDia = salida;
    let { horasNocturnas, horasDiurnas } = calcularHoras(actual, finDia);
    let monto = montoDia(horasDiurnas, horasNocturnas, ticketPerdido);

    cadena += actual.getDate() + "/" + (actual.getMonth()+1) + "/" + actual.getFullYear() + ": " + monto + "\n";
    total += monto;

    actual = new Date(inicioDia);
    actual.setDate(actual.getDate() + 1);
  }

  if (!mismoDia) {
    cadena += "Total: " + total;
  }
  return cadena.trim();
}



export { validarFechas, montoTotal, montoDia };