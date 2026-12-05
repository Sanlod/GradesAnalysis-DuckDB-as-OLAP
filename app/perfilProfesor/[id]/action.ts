"use server";

import { revalidatePath } from "next/cache";
import { actualizarRendimientoGruposDeProfesor } from "../../../backend/profesoresDAO";

interface CambioRendimiento {
    id: number;
    tutor_performance: number;
}

export async function guardarRendimientosAction(
    profesorId: number,
    gruposModificados: CambioRendimiento[]
) {
    const datosValidos =
        Number.isInteger(profesorId) &&
        gruposModificados.every(
            (grupo) =>
                Number.isInteger(grupo.id) &&
                Number.isInteger(grupo.tutor_performance) &&
                grupo.tutor_performance >= 0 &&
                grupo.tutor_performance <= 100
        );

    if (!datosValidos) {
        return { success: false };
    }

    try {
        await actualizarRendimientoGruposDeProfesor(profesorId, gruposModificados);
        revalidatePath(`/perfilProfesor/${profesorId}`);
        return { success: true };
    } catch (error) {
        console.error(error);
        return { success: false };
    }
}
