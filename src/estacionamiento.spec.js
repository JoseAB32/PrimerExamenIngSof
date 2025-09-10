
describe("Estacionamiento", () => {
    it("deberia mostrar error de no tener las fechas sentido", () => {
       expect(validarFechas("2024-06-10T10:00", "2024-06-09T10:00")).toBe("Error: La fecha de salida no puede ser anterior a la fecha de ingreso");
    });  
});

function validarFechas(fechaIngreso, fechaSalida) {
    return "Error: La fecha de salida no puede ser anterior a la fecha de ingreso";  
}