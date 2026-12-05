"use server";

import { getRendimientoEstudiante } from "../../backend/analiticaRendimientoDAO";

export async function getRendimientoEstudianteAction(id: string) {
    const estudianteId = Number(id);
    if (!Number.isInteger(estudianteId) || estudianteId <= 0) {
        return {
            success: false,
            estudiante: null,
        };
    }

    try {
        const estudiante = await getRendimientoEstudiante(estudianteId);

        if (!estudiante) {
            return {
                success: false,
                estudiante: null,
            };
        }

        return {
            success: true,
            estudiante,
        };
    } catch (error) {
        console.error("Error consultando el rendimiento:", error);

        return {
            success: false,
            estudiante: null,
        };
    }
}