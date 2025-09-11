import { validarFechas, montoTotal } from "./estacionamiento";

describe("Estacionamiento", () => {
    it("deberia mostrar error de no tener las fechas sentido", () => {
       expect(validarFechas("2024-06-10T10:00", "2024-06-09T10:00")).toBe("Error: La fecha de salida no puede ser anterior a la fecha de ingreso");
    });  

    it("deberia aceptar fechas correctas", () => {
       expect(validarFechas("2024-06-09T10:00", "2024-06-10T10:00")).toBe("Fechas correctas");
    });

    it("Deberia devovler el precio base por hora del dia", () => {
       expect(montoTotal("2024-06-09T10:00", "2024-06-09T11:00")).toBe("9/6/2024: 10");
    });

    it("Deberia devovler el precio base por mas de una hora del dia", () => {
       expect(montoTotal("2024-06-09T10:00", "2024-06-09T14:00")).toBe("9/6/2024: 40");
    });

    it("Deberia contar una hora mas de pasarse aunque sea con un minuto", () => {
       expect(montoTotal("2024-06-09T10:00", "2024-06-09T14:15")).toBe("9/6/2024: 50");
    });

    it("Deberia cobrar tarifa nocturna de ser entre las 22 y 6(para una sola hora)", () => {
       expect(montoTotal("2024-06-09T22:00", "2024-06-09T23:00")).toBe("9/6/2024: 6");
    });

    it("Deberia cobrar tarifa nocturna de ser entre las 22 y 6(para mas de una hora)", () => {
       expect(montoTotal("2024-06-09T01:00", "2024-06-09T05:00")).toBe("9/6/2024: 24");
    });

    it("Deberia poner combinar tarifas nocturnas y diurnas", () => {
       expect(montoTotal("2024-06-09T02:00", "2024-06-09T06:15")).toBe("9/6/2024: 34");
    });

    it("Deberia cobrar 80 Bs si se perdio el ticket", () => {
       expect(montoTotal("2024-06-09T10:00", "2024-06-09T11:00", true)).toBe("Por Perdida de Ticket: 80");
    });

    it("Deberia cobrar maximo 50 diario", () => {
       expect(montoTotal("2024-06-09T01:00", "2024-06-09T23:00")).toBe("9/6/2024: 50");
    });

    it("Deberia generar reporte multi-dia con total acumulado", () => {
       expect(montoTotal("2024-06-09T00:00", "2024-06-11T23:59")).toBe(
       "9/6/2024: 50\n10/6/2024: 50\n11/6/2024: 50\nTotal: 150"
      );
});
});

