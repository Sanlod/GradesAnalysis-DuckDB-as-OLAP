"use client";
import { useState } from 'react';
import { guardarCambiosAction, sacarPromedioAction } from './action';

interface Grupo {
    id: number;
    name: string;
    credits: number;
    grade: number;
    assistance: number;
    course_name: string;
    period: string;
}
export default function EditorGrupos( {studentId, grupos }: { studentId: number; grupos: Grupo[] }) {
    const [cambios, setCambios] = useState<Record<number, Grupo>>({});
    const [guardando, setGuardando] = useState(false);

    const actualizarDato = (grupoId: number, campo: 'grade' | 'assistance', valor: number) => {
        const grupoOriginal = grupos.find((grupo) => grupo.id === grupoId);
        if (!grupoOriginal) return;

        setCambios((prevCambios) => ({
            ...prevCambios,
            [grupoId]: {
                ...(prevCambios[grupoId] ?? grupoOriginal),
                [campo]: valor
            }
        }));
    };

    const guardarCambios = async () => {
        const gruposModificados = Object.values(cambios);
        if (gruposModificados.length === 0) {
            alert('No hay cambios para guardar.');
            return;
        }
        for (const cambio of gruposModificados){
            if(cambio.grade > 100 || cambio.grade < 0 || cambio.assistance > 100 || cambio.assistance < 0){
                alert('Asistencia y nota deben estar entre 0 y 100');
                return;
            }
        }

        setGuardando(true);
        const resultado = await guardarCambiosAction(studentId, gruposModificados);
        await sacarPromedioAction(studentId);
        if (resultado.success) {
            alert('Cambios guardados con éxito');
            setCambios({});
        } else {
            alert('Error al guardar');
        }
        setGuardando(false);
    }
    if (grupos.length === 0) {
        return <p>No está inscrito en ningún grupo.</p>;
    }
    return (
        <div className="mt-8">
            <button onClick={guardarCambios} className="mb-4 p-2 bg-green-600 text-white rounded">
                Guardar Cambios
            </button>
            <div className="grid gap-4">
                {grupos.map((grupo) => (
                    <div key={grupo.id} className="bg-gray-800 p-4 rounded-lg flex items-center justify-between">
                        <div className="w-1/3">
                            <span className="font-mono text-sm text-gray-400">ID: {grupo.id}</span>
                            <p className="text-gray-300">{grupo.name}</p>
                            <p className="text-gray-300">{grupo.course_name} ({grupo.period})</p>
                            <p className="text-gray-300">{grupo.credits} créditos</p>
                            <p className="text-gray-300">{grupo.grade} nota</p>
                            <p className="text-gray-300">{grupo.assistance} asistencia</p>
                        </div>
                        <div className="w-1/3 px-2">
                                <label className="block text-sm text-gray-400 mb-1">Nota</label>
                                <input 
                                    type="number" 
                                    value={cambios[grupo.id]?.grade ?? grupo.grade}
                                    onChange={(e) => actualizarDato(grupo.id, 'grade', Number(e.target.value))}
                                    className="w-24 p-2 rounded bg-gray-700 text-white border border-gray-600 focus:border-blue-500 outline-none"
                                />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Asistencia</label>
                            <input 
                                type="number" 
                                value={cambios[grupo.id]?.assistance ?? grupo.assistance}
                                onChange={(e) => actualizarDato(grupo.id, 'assistance', Number(e.target.value))}
                                className="w-24 p-2 rounded bg-gray-700 text-white border border-gray-600 focus:border-blue-500 outline-none"
                            />
                        </div>
                    </div>
                ))}

            </div>
            <pre className="mt-4 p-4 text-green-400 bg-black">
                Cambios en memoria guaus esto está super chiva la velda: {JSON.stringify(cambios, null, 2)}
            </pre>
        </div>

    )
}