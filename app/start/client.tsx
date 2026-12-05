"use client";
import {useState} from 'react';
import {useRouter} from 'next/navigation';
export default function CbEstudiantes({ estudiantes }: { estudiantes: { id: number; name: string }[] }){
    const [seleccion, setSeleccion] = useState("");
    const router = useRouter();

    const irAPerfil = () => {
        if (!seleccion){
            alert("Por favor, seleccione un estudiante antes de continuar.");
            return;
        }
        router.push(`/perfilEstudiante/${seleccion}`);
    }
    const irAGrupos = () => {
        router.push(`/analiticaGrupos`);
    }
    const irAInvidivual = () => {
        router.push(`/analiticaIndividual`);
    }
    const irARendimiento = () => {
        router.push(`/analiticaRendimiento`);
    }
    const irACarrera = () => {
        router.push(`/carrera`);
    }
    const irACurso = () => {
        router.push(`/curso`);
    }
    const irASede = () => {
        router.push(`/sede`);
    }
    return (
        <div className="z-10 w-full max-w-2xl">
            <select 
                value={seleccion}
                onChange={(e) => setSeleccion(e.target.value)}
                className="z-10 max-w-2xl text-black bg-white"
            ><option value="" disabled>Seleccione un estudiante</option>
            {estudiantes.map((estudiante) => (
                <option key={estudiante.id} value={estudiante.id}> {estudiante.name}</option>
            ))}
             </select>
              <button
                    onClick={irAPerfil}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600 margin-left-5 margin-right-5 position-relative"
                >
                    Ir al perfil
                </button>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                <button
                    onClick={irAGrupos}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Analítica de grupos
                </button>
                <button
                    onClick={irAInvidivual}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Analítica individual
                </button>
                <button
                    onClick={irARendimiento}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Analítica de rendimiento
                </button>
                <button
                    onClick={irACarrera}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Estadísticas por carrera
                </button>
                <button
                    onClick={irACurso}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Estadísticas por curso
                </button>
                <button
                    onClick={irASede}
                    className="z-10 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Estadísticas por sede
                </button>
            </div>

        </div> 
        
    )
}