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
    const horasEstacionado = salida.getHours() - ingreso.getHours();
    console.log(horasEstacionado);
    return horasEstacionado * 10; 
}

export { validarFechas, montoDia };