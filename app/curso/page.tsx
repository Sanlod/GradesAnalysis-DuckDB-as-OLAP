import MostrarStats from './cliente';
import {getCursos} from '../../backend/cursoDAO';
export const instant = false;

interface Curso {
    id: number;
    name: string;
}

export default async function StatCurso() {
    const cursosbd = await getCursos() as Curso[];
    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="text-3xl font-bold mb-4">Estadísticas por curso</h1>
                <div className="bg-gray-100 text-black p-4 rounded shadow">
                    <MostrarStats cursos={cursosbd} />
                </div>
            </div>
        </main>
    );
}