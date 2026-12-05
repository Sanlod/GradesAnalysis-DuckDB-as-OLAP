"use server";
import { revalidatePath } from 'next/cache';
import { porcentAprob, varNota, promXSede} from '../../backend/sedeDAO';

interface Filtros{
    sede: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
}

export async function aplicarFiltros(filtros: Filtros) {
    const por = await porcentAprob(filtros);
    revalidatePath(`/sede`);
    return por;

}

export async function getVarNotas(filtros: Filtros){
    const res = await varNota(filtros);
    revalidatePath(`/sede`);
    return res;
}

export async function getPromXSede(filtros: Filtros){
    const res = await promXSede(filtros);
    revalidatePath(`/sede`);
    return res;
}