function validarFechas(fechaIngreso, fechaSalida) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    if (salida >= ingreso) {
        return "Fechas correctas";
    }
    return "Error: La fecha de salida no puede ser anterior a la fecha de ingreso";  
}

function calcularHoras(ingreso, salida) {
    let horasEstacionado;
    if (salida.getHours() >= ingreso.getHours()) {
        horasEstacionado = salida.getHours() - ingreso.getHours();
    } else {
        horasEstacionado = (24 - ingreso.getHours()) + salida.getHours();   
    }

    if (salida.getMinutes() !== 0){
        horasEstacionado = horasEstacionado + 1;
    }

    if( ingreso.getHours() >= 22 || ingreso.getHours() < 6 ){
        return horasEstacionado * 6; 
    } else {
        return horasEstacionado * 10; 
    }
}

function montoDia(fechaIngreso, fechaSalida) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    let horasEstacionado = calcularHoras(ingreso, salida);

    return horasEstacionado; 
}

export { validarFechas, montoDia };