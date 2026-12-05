"use server";
import { revalidatePath } from 'next/cache';
import { ResultadoCurso, PromediosCurso, ResultadosPorProfesor, ResultadosPorGrupo } from '../../backend/cursoDAO';

interface Filtros{
    curso: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
    profesor: number | null;
    grupo: number | null;
}

export async function getResultadoCurso(filtros: Filtros){
    const resCurso = await ResultadoCurso(filtros);
    revalidatePath(`/curso`);
    return resCurso;
}

export async function getPromediosCurso(filtros: Filtros){
    const resPromedios = await PromediosCurso(filtros);
    revalidatePath(`/curso`);
    return resPromedios;
}

export async function getResultadosPorProfesor(filtros: Filtros){
    const resProfesor = await ResultadosPorProfesor(filtros);
    revalidatePath(`/curso`);
    return resProfesor;
}

export async function getResultadosPorGrupo(filtros: Filtros){
    const resGrupo = await ResultadosPorGrupo(filtros);
    revalidatePath(`/curso`);
    return resGrupo;
}