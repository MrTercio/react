import { differenceInCalendarDays } from "date-fns";

// Calcula la diferencia en días entre dos fechas
export function calcularDiferenciaDias(
    fechaInicio: Date,
    fechaFin: Date
): number {

    return differenceInCalendarDays(fechaFin, fechaInicio);

}