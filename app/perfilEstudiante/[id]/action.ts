"use server";
import { revalidatePath } from 'next/cache';
import { actualizarGruposDeEstudiante, promediarPerformance} from '../../../backend/estudiantesDAO';

interface Grupo {
    id: number;
    name: string;
    credits: number;
    grade: number;
    assistance: number;
    course_name: string;
    period: string;
}

export async function guardarCambiosAction(studentId: number, gruposModificados: Grupo[]) {
    try {
        await actualizarGruposDeEstudiante(studentId, gruposModificados);
        revalidatePath(`/perfilEstudiante/${studentId}`); 
        
        return { success: true };
    } catch (error) {
        console.error(error);
        return { success: false };
    }
}

export async function sacarPromedioAction(studentId: number){
    try{
        await promediarPerformance(studentId);
        revalidatePath(`/perfilEstudiante/${studentId}`); 
    } catch (error) {
        console.error(error);
        return { success: false };
    }
}