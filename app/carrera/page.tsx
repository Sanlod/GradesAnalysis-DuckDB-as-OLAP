import MostrarStats from './cliente';
import {getCarreras} from '../../backend/carreraDAO';
export const instant = false;

interface Carrera {
    id: number;
    name: string;
}

export default async function StatsCarrera() {
    const carrerasbd = await getCarreras() as Carrera[];
    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="text-3xl font-bold mb-4">Estadísticas por carrera</h1>
                <div className="bg-gray-100 text-black p-4 rounded shadow">
                    <MostrarStats carreras={carrerasbd} />
                </div>
            </div>
        </main>
    );
}