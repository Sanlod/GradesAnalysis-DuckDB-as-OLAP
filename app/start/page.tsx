import CbEstudiantes from './client';
import CbProfesores from "./profesorClient";
import {getallEstudiantes} from '../../backend/estudiantesDAO';
import { getAllProfesores } from "../../backend/profesoresDAO";
import {iniciarEsquema} from '../../backend/db';
import {connection} from 'next/server';

export const instant = false;

export default async function Home() {
    await connection();
    await iniciarEsquema();

    const estudiantes = (await getallEstudiantes()) as {
        id: number;
        name: string
    }[];

    const profesores = (await getAllProfesores()) as {
        id: number;
        name: string;
    }[];



    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24">
            <div className="z-10 w-full max-w-5xl min-h-screen bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: "url('/sheldonComputer.png')" }}
            >
                <h1 className="mb-8 text-3xl font-bold">
                    Sistema de Gestión Académica
                </h1>

                <div className="flex gap-8">
                    <CbEstudiantes estudiantes={estudiantes} />
                    <CbProfesores profesores={profesores} />
                </div>
            </div>
        </main>
    );
}