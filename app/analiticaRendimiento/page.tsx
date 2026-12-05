import { connection } from "next/server";

import {
    getEstudiantesParaSeleccion,
    getRendimientoGeneral,
} from "../../backend/analiticaRendimientoDAO";

import AnaliticaRendimientoCliente from "./cliente";

export const instant = false;

export default async function AnaliticaRendimientoPage() {
    await connection();

    const estudiantes = await getEstudiantesParaSeleccion();
    const rendimientoGeneral = await getRendimientoGeneral();

    return (
        <AnaliticaRendimientoCliente
            estudiantes={estudiantes}
            rendimientoGeneral={rendimientoGeneral}
        />
    );
}