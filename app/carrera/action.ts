"use server";
import { porcentAprob, varNota, promXSede} from '../../backend/carreraDAO';

interface Filtros{
    carrera: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
}

export async function aplicarFiltros(filtros: Filtros) {
    const por = await porcentAprob(filtros);
    return por;

}

export async function getVarNotas(filtros: Filtros){
    const res = await varNota(filtros);
    return res;
}

export async function getPromXSede(filtros: Filtros){
    const res = await promXSede(filtros);
    return res;
}