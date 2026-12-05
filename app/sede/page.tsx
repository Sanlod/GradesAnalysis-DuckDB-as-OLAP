import MostrarStats from './cliente';
import {getSedes} from '../../backend/sedeDAO';
export const instant = false;

interface Sede {
    id: number;
    name: string;
}

export default async function StatSede() {
    const sedesbd = await getSedes() as Sede[];
    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="text-3xl font-bold mb-4">Estadísticas por sede</h1>
                <div className="bg-gray-100 text-black p-4 rounded shadow">
                    <MostrarStats sedes={sedesbd} />
                </div>
            </div>
        </main>
    );
}