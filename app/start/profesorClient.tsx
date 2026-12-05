"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Profesor {
    id: number;
    name: string;
}

export default function CbProfesores({
    profesores,
}: {
    profesores: Profesor[];
}) {
    const [seleccion, setSeleccion] = useState("");
    const router = useRouter();

    const irAPerfil = () => {
        if (!seleccion) {
            alert("Seleccione un profesor antes de continuar.");
            return;
        }

        router.push(`/perfilProfesor/${seleccion}`);
    };

    return (
        <div className="z-10 w-full max-w-2xl">
            <select
                value={seleccion}
                onChange={(event) => setSeleccion(event.target.value)}
                className="z-10 max-w-2xl"
            >
                <option value="" disabled>
                    Seleccione un profesor
                </option>

                {profesores.map((profesor) => (
                    <option key={profesor.id} value={profesor.id}>
                        {profesor.name}
                    </option>
                ))}
            </select>

            <button
                onClick={irAPerfil}
                className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Ir al perfils
            </button>
        </div>
    );
}