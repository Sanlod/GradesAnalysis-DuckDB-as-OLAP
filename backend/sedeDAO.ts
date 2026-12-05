import {queryDB} from './db';

interface Filtros{
    sede: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
}

interface Stats{
    cantEstudiantes: number | null; 
    resultado: number | null; 
    promedioNota: number | null; 
    promedioAsistencia: number | null; 
    promedioPerformance: number | null

}


async function getSedes(){
    return await queryDB(
        `
        SELECT * FROM headquarter;
        `
    );
}


async function porcentAprob(filtros: Filtros) {
    let fechaIn = null;
    let fechaF = null;
    let where = "1=1";


    if (filtros.fechaInicio !== null) {
        
        const inicioStr = filtros.fechaInicio.toISOString().split('T')[0];
        fechaIn = `'${inicioStr}'`;
    }

    if (filtros.fechaFin !== null) {
        
        const finStr = filtros.fechaFin.toISOString().split('T')[0];
        fechaF = `'${finStr}'`;
    }

    if (fechaF !== null && fechaIn !== null){
        where = `g.date <= ${fechaF} AND g.date >= ${fechaIn}`;
    }

    const resultado = await queryDB(`
        SELECT 
        NULLIF(COUNT(*), 0) as cantStudXGrupo,
        COUNT(DISTINCT s.id) as cantEstudiantes,
        (SUM(CASE WHEN sg.grade >= 70 AND sg.assistance >= 85 THEN 1.0 ELSE 0.0 END) / cantStudXGrupo) * 100 as resultado,
        (SUM(sg.grade)/ cantStudXGrupo) as promedioNota,
        (SUM(sg.assistance) / cantStudXGrupo) as promedioAsistencia,
        (SUM(s.performance) / cantStudXGrupo) as promedioPerformance
        FROM studentXgrupo sg
        JOIN student s
        ON sg.student_id = s.id
        JOIN grupo g
        ON sg.grupo_id = g.id
        WHERE ${where} AND s.headquarter_id = ${filtros.sede}
        
        `) as Stats[];

    const porcentaje = resultado[0];

    return porcentaje;
}

async function varNota(filtros: Filtros){
    let fechaIn = null;
    let fechaF = null;
    let where = "1=1";


    if (filtros.fechaInicio !== null) {
        
        const inicioStr = filtros.fechaInicio.toISOString().split('T')[0];
        fechaIn = `'${inicioStr}'`;
    }

    if (filtros.fechaFin !== null) {
        
        const finStr = filtros.fechaFin.toISOString().split('T')[0];
        fechaF = `'${finStr}'`;
    }

    if (fechaF !== null && fechaIn !== null){
        where = `g.date <= ${fechaF} AND g.date >= ${fechaIn}`;
    }

    const resultado = await queryDB(

        `
        SELECT
        g.date,
        NULLIF(COUNT(*), 0) as cantStudXGrupo,
        (SUM(sg.grade)/ cantStudXGrupo) as promedioNota
        FROM studentXgrupo sg
        JOIN grupo g
        ON sg.grupo_id = g.id
        JOIN student s
        ON sg.student_id = s.id
        WHERE ${where} AND s.headquarter_id = ${filtros.sede}
        GROUP BY g.date;
        `
    ) as {date: Date; promedioNota: number}[];
    return resultado;
}

async function promXSede(filtros: Filtros){
    let fechaIn = null;
    let fechaF = null;
    let where = "1=1";


    if (filtros.fechaInicio !== null) {
        
        const inicioStr = filtros.fechaInicio.toISOString().split('T')[0];
        fechaIn = `'${inicioStr}'`;
    }

    if (filtros.fechaFin !== null) {
        
        const finStr = filtros.fechaFin.toISOString().split('T')[0];
        fechaF = `'${finStr}'`;
    }

    if (fechaF !== null && fechaIn !== null){
        where = `g.date <= ${fechaF} AND g.date >= ${fechaIn}`;
    }

    const resultado = await queryDB(
        `
        SELECT
        h.name as nombre,
        NULLIF(COUNT(*), 0) as cantStudXGrupo,
        (SUM(sg.grade)/ cantStudXGrupo) as promedioNota,
        (SUM(CASE WHEN sg.grade >= 70 AND sg.assistance >= 85 THEN 1.0 ELSE 0.0 END) / cantStudXGrupo) * 100 as aprobacion,
        (SUM(sg.assistance) / cantStudXGrupo) as promedioAsistencia,
        (SUM(s.performance) / cantStudXGrupo) as promedioPerformance
        FROM studentXgrupo sg
        JOIN grupo g
        ON sg.grupo_id = g.id
        JOIN student s
        ON sg.student_id = s.id
        JOIN headquarter h
        ON s.headquarter_id = h.id
        WHERE ${where}
        GROUP BY h.name;
        `
    ) as {nombre: string; promedioNota: number, aprobacion: number, promedioAsistencia: number, promedioPerformance: number}[];
    return resultado;
}



export {porcentAprob, getSedes, varNota, promXSede};
