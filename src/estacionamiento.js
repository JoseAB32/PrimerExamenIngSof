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

function montoDia(horasDiurnas, horasNocturnas, ticketPerdido) {
    let total = (horasDiurnas * 10) + (horasNocturnas * 6);
    if(ticketPerdido) {
        return 80;
    } else {
        if(total > 50) {
            return 50;
        } else {
            return total;
        }
    } 
}

function montoTotal(fechaIngreso, fechaSalida, ticketPerdido = false) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    let {horasNocturnas, horasDiurnas} = calcularHoras(ingreso, salida);

    let res = ingreso.getDate()+"/"+ingreso.getMonth()+"/"+ingreso.getFullYear()+": "+ montoDia(horasDiurnas, horasNocturnas, ticketPerdido); 
    return res; 
}

export { validarFechas, montoTotal, montoDia };