function validarFechas(fechaIngreso, fechaSalida) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    if (salida >= ingreso) {
        return "Fechas correctas";
    }
    return "Error: La fecha de salida no puede ser anterior a la fecha de ingreso";  
}

function montoDia(fechaIngreso, fechaSalida) {
    const ingreso = new Date(fechaIngreso);
    const salida = new Date(fechaSalida);
    let horasEstacionado = salida.getHours() - ingreso.getHours();
    if (salida.getMinutes() !== 0){
        horasEstacionado = horasEstacionado + 1;
    }

    if( ingreso.getHours() >= 22 || ingreso.getHours() < 6 ){
        return 6; 
    }

    return horasEstacionado * 10; 
}

export { validarFechas, montoDia };