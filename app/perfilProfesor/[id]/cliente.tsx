"use client";

import { useState } from "react";
import { guardarRendimientosAction } from "./action";

interface Grupo {
    id: number;
    group_name: string;
    period: string;
    tutor_performance: number;
    course_id: number;
    course_name: string;
    credits: number;
}

export default function EditorRendimientoProfesor({
    profesorId,
    grupos,
}: {
    profesorId: number;
    grupos: Grupo[];
}) {
    const [cambios, setCambios] = useState<Record<number, number>>({});
    const [guardando, setGuardando] = useState(false);

    const actualizarRendimiento = (grupoId: number, valor: number) => {
        setCambios((cambiosAnteriores) => ({
            ...cambiosAnteriores,
            [grupoId]: valor,
        }));
    };

    const guardarCambios = async () => {
        const gruposModificados = Object.entries(cambios).map(
            ([grupoId, rendimiento]) => ({
                id: Number(grupoId),
                tutor_performance: rendimiento,
            })
        );

        if (gruposModificados.length === 0) {
            alert("No hay cambios para guardar.");
            return;
        }

        setGuardando(true);
        const resultado = await guardarRendimientosAction(
            profesorId,
            gruposModificados
        );

        if (resultado.success) {
            alert("Rendimiento guardado con éxito.");
            setCambios({});
        } else {
            alert("No se pudo guardar el rendimiento.");
        }

        setGuardando(false);
    };

    if (grupos.length === 0) {
        return <p>No imparte ningún grupo.</p>;
    }

    return (
        <div className="mt-8">
            <button
                onClick={guardarCambios}
                disabled={guardando}
                className="mb-4 rounded bg-green-600 p-2 text-white disabled:opacity-50"
            >
                {guardando ? "Guardando..." : "Guardar cambios"}
            </button>

            <div className="grid gap-4">
                {grupos.map((grupo) => (
                    <div
                        key={grupo.id}
                        className="flex items-center justify-between rounded-lg bg-gray-800 p-4"
                    >
                        <div className="w-2/3">
                            <span className="font-mono text-sm text-gray-400">
                                ID: {grupo.id}
                            </span>
                            <p className="text-gray-300">{grupo.group_name}</p>
                            <p className="text-gray-300">
                                {grupo.course_name} ({grupo.period})
                            </p>
                            <p className="text-gray-300">
                                {grupo.credits} créditos
                            </p>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm text-gray-400">
                                Rendimiento
                            </label>
                            <input
                                type="number"
                                step="1"
                                min="0"
                                max="100"
                                value={cambios[grupo.id] ?? grupo.tutor_performance}
                                onChange={(event) =>
                                    actualizarRendimiento(
                                        grupo.id,
                                        Number(event.target.value)
                                    )
                                }
                                className="w-24 rounded border border-gray-600 bg-gray-700 p-2 text-white outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
