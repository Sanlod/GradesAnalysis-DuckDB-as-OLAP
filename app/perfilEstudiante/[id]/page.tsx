import {getEstudianteById, carrerasDeEstudiante, gruposDeEstudiante, getSede} from '../../../backend/estudiantesDAO';
import {connection} from 'next/server';
import EditorGrupos from './cliente';
export const instant = false;
interface PerfilProps {
    params: Promise<{
        id: string;
    }>;
}

interface Grupo {
    id: number;
    name: string;
    credits: number;
    grade: number;
    assistance: number;
    course_name: string;
    period: string;
}

export default async function PerfilEstudiante({ params }: PerfilProps) {
    await connection();
    const {id} = await params;
    const carreras = await carrerasDeEstudiante(Number(id)) as { id: number; name: string; university_id: number }[] | undefined;
    const grupos = await gruposDeEstudiante(Number(id)) as Grupo[];
    const estudiante = await getEstudianteById(Number(id)) as { id: number; name: string; performance: string; headquarter_id: number; school_grade: number; highschool_grade: number } | undefined;
    if (!estudiante) {
        return (<main className="flex min-h-screen flex-col items-center justify-center p-24">
                <h1 className="text-red-500 text-2xl font-bold">Estudiante no encontrado.</h1>
            </main>);
    }
    const sede = await getSede(estudiante.headquarter_id);
    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 w-full max-w-5xl">
                <h1 className="text-3xl font-bold mb-4">Perfil de: {estudiante.name}</h1>
                <div className="bg-gray-100 text-black p-4 rounded shadow">
                    <p><strong>ID del Sistema:</strong> {estudiante.id}</p>
                    <p><strong>Rendimiento:</strong> {estudiante.performance}</p>
                    <p><strong>Carreras:</strong> {carreras && carreras.length > 0 ? carreras.map(carrera => carrera.name).join(', ') : 'No inscrito en ninguna carrera'}</p>
                    <p><strong>Sede:</strong> {sede ?? 'Sede no encontrada'}</p>
                    <p><strong>NotaEscuela:</strong>{estudiante.school_grade ? estudiante.school_grade : 'Sin nota de escuela'}</p>
                    <p><strong>NotaColegio:</strong>{estudiante.highschool_grade ? estudiante.highschool_grade : 'Sin nota de colegio'}</p>
                    <p><strong>Grupos:</strong></p>
                    <EditorGrupos studentId={Number(id)} grupos={grupos} />
                </div>
            </div>
        </main>
    );
}
