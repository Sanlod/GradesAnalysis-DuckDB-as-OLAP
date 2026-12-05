import { connection } from "next/server";
import {
    getProfesorById,
    gruposDeProfesor,
} from "../../../backend/profesoresDAO";
import EditorRendimientoProfesor from "./cliente";

export const instant = false;

interface PerfilProfesorProps {
    params: Promise<{
        id: string;
    }>;
}

interface Profesor {
    id: number;
    name: string;
}

interface Grupo {
    id: number;
    group_name: string;
    period: string;
    tutor_performance: number;
    course_id: number;
    course_name: string;
    credits: number;
}

export default async function PerfilProfesor({
    params,
}: PerfilProfesorProps) {
    await connection();

    const { id } = await params;
    const profesorId = Number(id);

    const profesor = await getProfesorById(profesorId) as Profesor | undefined;
    const grupos = await gruposDeProfesor(profesorId) as Grupo[];

    if (!profesor) {
        return (
            <main className="flex min-h-screen items-center justify-center p-24">
                <h1 className="text-2xl font-bold text-red-500">
                    Profesor no encontrado.
                </h1>
            </main>
        );
    }
    // Calcula el rendimiento general del profesor con los rendimientos de los grupos que imparte.
    const rendimientoGeneral = grupos.length > 0
        ? grupos.reduce(
            (suma, grupo) => suma + grupo.tutor_performance,
            0
        ) / grupos.length
        : null;

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="mb-4 text-3xl font-bold">
                    Perfil de: {profesor.name}
                </h1>

                <div className="rounded bg-gray-100 p-4 text-black shadow">
                    <p><strong>ID del sistema:</strong> {profesor.id}</p>
                    <p>
                        <strong>Rendimiento general:</strong>{" "}
                        {rendimientoGeneral === null
                            ? "Sin datos"
                            : rendimientoGeneral.toFixed(2)}
                    </p>
                    <p><strong>Grupos y cursos impartidos:</strong></p>
                    <EditorRendimientoProfesor
                        profesorId={profesor.id}
                        grupos={grupos}
                    />
                </div>
            </div>
        </main>
    );
}
