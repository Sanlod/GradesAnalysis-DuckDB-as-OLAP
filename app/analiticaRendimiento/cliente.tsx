"use client";

import { useState } from "react";
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { getRendimientoEstudianteAction } from "./action";

import type {
    EstudianteSeleccion,
    RendimientoEstudiante,
    RendimientoEtapas,
} from "../../backend/analiticaRendimientoDAO";

interface AnaliticaRendimientoProps {
    estudiantes: EstudianteSeleccion[];
    rendimientoGeneral: RendimientoEtapas;
}

export default function AnaliticaRendimientoCliente({
    estudiantes,
    rendimientoGeneral,
}: AnaliticaRendimientoProps) {
    const [estudianteId, setEstudianteId] = useState("");
    const [rendimientoEstudiante, setRendimientoEstudiante] =
        useState<RendimientoEstudiante | null>(null);

    const seleccionarEstudiante = async (id: string) => {
        setEstudianteId(id);

        if (!id) {
            setRendimientoEstudiante(null);
            return;
        }

        const resultado = await getRendimientoEstudianteAction(id);

        if (resultado.success && resultado.estudiante) {
            setRendimientoEstudiante(resultado.estudiante);
        } else {
            setRendimientoEstudiante(null);
        }
    };

    const datosGrafica = [
        {
            etapa: "Escuela",
            general: rendimientoGeneral.escuela ?? 0,
            estudiante: rendimientoEstudiante?.escuela ?? null,
        },
        {
            etapa: "Colegio",
            general: rendimientoGeneral.colegio ?? 0,
            estudiante: rendimientoEstudiante?.colegio ?? null,
        },
        {
            etapa: "Universidad",
            general: rendimientoGeneral.universidad ?? 0,
            estudiante: rendimientoEstudiante?.universidad ?? null,
        },
    ];

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="mb-2 text-3xl font-bold">
                    Evolución del rendimiento académico
                </h1>
                <p className="mb-8 text-gray-400">
                    Notas de Escuela, Colegio y Universidad.
                </p>

                <div className="mb-8">
                    <label
                        htmlFor="estudiante"
                        className="mb-2 block text-sm text-gray-400"
                    >
                        Estudiante
                    </label>
                    <select
                        id="estudiante"
                        value={estudianteId}
                        onChange={(event) =>
                            seleccionarEstudiante(event.target.value)
                        }
                        className="rounded bg-white p-2 text-black"
                    >
                        <option value="">Seleccione un estudiante</option>

                        {estudiantes.map((estudiante) => (
                            <option key={estudiante.id} value={estudiante.id}>
                                {estudiante.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                    {datosGrafica.map((dato) => (
                        <div
                            key={dato.etapa}
                            className="rounded-lg bg-gray-800 p-4"
                        >
                            <h2 className="mb-2 font-semibold">{dato.etapa}</h2>
                            <p className="text-sm text-gray-400">
                                Promedio general: {dato.general}
                            </p>
                            {rendimientoEstudiante && (
                                <p className="text-sm text-blue-400">
                                    {rendimientoEstudiante.name}: {dato.estudiante ?? "Sin datos"}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                <div className="rounded-lg bg-gray-900 p-4">
                    <h2 className="mb-4 text-xl font-semibold">
                        Comparación por etapa
                    </h2>

                    <div className="h-96 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={datosGrafica}>
                                <CartesianGrid
                                    stroke="#374151"
                                    strokeDasharray="3 3"
                                />
                                <XAxis
                                    dataKey="etapa"
                                    tick={{ fill: "#d1d5db" }}
                                />
                                <YAxis
                                    domain={[0, 100]}
                                    tick={{ fill: "#d1d5db" }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#1f2937",
                                        borderColor: "#4b5563",
                                        color: "#ffffff",
                                    }}
                                />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="general"
                                    name="Promedio general"
                                    stroke="#22c55e"
                                    strokeWidth={3}
                                />

                                {rendimientoEstudiante && (
                                    <Line
                                        type="monotone"
                                        dataKey="estudiante"
                                        name={rendimientoEstudiante.name}
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                    />
                                )}
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </main>
    );
}
