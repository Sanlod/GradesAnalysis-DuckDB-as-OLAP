import {queryDB} from './db';

interface Filtros{
    curso: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
    profesor: number | null;
    grupo: number | null;
}

interface Stats{
    cantEstudiantes: number | null;
    cantAprobados: number | null;
    cantReprobados: number | null;
    promedioNota: number | null;
    promedioAsistencia: number | null;
    promedioPerformance: number | null;
    promedioAprobadosXProfesor: number | null;
    promedioEstudiantesAprobados: number | null;
    promedioReprobadosXProfesors: number | null;
    promedioEstudiantesReprobados: number | null;
    resultado: number | null;
}

// Factory Method para stats específicas de curso, profesor y grupo
interface ResultadoCurso extends Stats {
    cantEstudiantes: number;
    cantAprobados: number;
    cantReprobados: number;
    resultado: number | null;
}

interface PromediosCurso extends Stats {
    promedioNota: number | null;
    promedioAsistencia: number | null;
    promedioPerformance: number | null;
}

interface ResultadoPorProfesor extends Stats {
    tutorId: number;
    profesor: string;
    promedioNota: number | null;
    promedioAsistencia: number | null;
    promedioPerformance: number | null;
    cantAprobados: number;
    cantReprobados: number;
}

interface ResultadoPorGrupo {
    grupoId: number;
    grupo: string;
    cantEstudiantes: number;
    cantAprobados: number;
    cantReprobados: number;
    promedioNota: number | null;
    promedioAsistencia: number | null;
    promedioPerformance: number | null;
    resultado: number | null;
}


async function getCursos(){
    return await queryDB(
        `
        SELECT * FROM course;
        `
    );
}

function whereCursoFechas(filtros: Filtros): string {
    if (!Number.isInteger(filtros.curso)) {
        throw new RangeError('El identificador del curso debe ser un entero.');
    }

    const condiciones = [`g.course_id = ${filtros.curso}`];
    if (filtros.profesor !== null) {
        if (!Number.isInteger(filtros.profesor)) {
            throw new RangeError('El identificador del profesor debe ser un entero.');
        }
        condiciones.push(`g.tutor_id = ${filtros.profesor}`);
    }
    if (filtros.grupo !== null) {
        if (!Number.isInteger(filtros.grupo)) {
            throw new RangeError('El identificador del grupo debe ser un entero.');
        }
        condiciones.push(`g.id = ${filtros.grupo}`);
    }
    if (filtros.fechaInicio !== null) {
        const fechaInicio = filtros.fechaInicio.toISOString().split('T')[0];
        condiciones.push(`g.date >= '${fechaInicio}'`);
    }
    if (filtros.fechaFin !== null) {
        const fechaFin = filtros.fechaFin.toISOString().split('T')[0];
        condiciones.push(`g.date <= '${fechaFin}'`);
    }

    return condiciones.join(' AND ');
}

const joinsCurso = `
    FROM studentXgrupo sg
    JOIN student s ON s.id = sg.student_id
    JOIN grupo g ON g.id = sg.grupo_id
`;

async function ResultadoCurso(filtros: Filtros) {
    const where = whereCursoFechas(filtros);
    const resultado = await queryDB(`
        SELECT
            COUNT(DISTINCT sg.student_id) AS cantEstudiantes,
            COALESCE(SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END), 0) AS cantAprobados,
            COALESCE(SUM(CASE WHEN sg.grade < 70 THEN 1 ELSE 0 END), 0) AS cantReprobados,
            100.0 * SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END)
                / NULLIF(COUNT(*), 0) AS resultado
        ${joinsCurso}
        WHERE ${where};
    `) as ResultadoCurso[];

    return resultado[0] as ResultadoCurso | undefined;
}

async function PromediosCurso(filtros: Filtros) {
    const where = whereCursoFechas(filtros);
    const resultado = await queryDB(`
        SELECT
            AVG(CAST(sg.grade AS DOUBLE)) AS promedioNota,
            AVG(CAST(sg.assistance AS DOUBLE)) AS promedioAsistencia,
            AVG(CAST(s.performance AS DOUBLE)) AS promedioPerformance
        ${joinsCurso}
        WHERE ${where};
    `) as PromediosCurso[];

    return resultado[0] as PromediosCurso | undefined;
}

async function ResultadosPorProfesor(filtros: Filtros) {
    const where = whereCursoFechas(filtros);
    return await queryDB(`
        SELECT
            t.id AS tutorId,
            t.name AS profesor,
            AVG(CAST(sg.grade AS DOUBLE)) AS promedioNota,
            AVG(CAST(sg.assistance AS DOUBLE)) AS promedioAsistencia,
            AVG(CAST(s.performance AS DOUBLE)) AS promedioPerformance,
            SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END) AS cantAprobados,
            SUM(CASE WHEN sg.grade < 70 THEN 1 ELSE 0 END) AS cantReprobados
        ${joinsCurso}
        JOIN tutor t ON t.id = g.tutor_id
        WHERE ${where}
        GROUP BY t.id, t.name
        ORDER BY t.name;
    `) as ResultadoPorProfesor[];
}

async function ResultadosPorGrupo(filtros: Filtros) {
    const where = whereCursoFechas(filtros);
    return await queryDB(`
        SELECT
            g.id AS grupoId,
            g.name AS grupo,
            COUNT(DISTINCT sg.student_id) AS cantEstudiantes,
            SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END) AS cantAprobados,
            SUM(CASE WHEN sg.grade < 70 THEN 1 ELSE 0 END) AS cantReprobados,
            AVG(CAST(sg.grade AS DOUBLE)) AS promedioNota,
            AVG(CAST(sg.assistance AS DOUBLE)) AS promedioAsistencia,
            AVG(CAST(s.performance AS DOUBLE)) AS promedioPerformance,
            100.0 * SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END)
                / NULLIF(COUNT(*), 0) AS resultado
        ${joinsCurso}
        WHERE ${where}
        GROUP BY g.id, g.name
        ORDER BY g.name;
    `) as ResultadoPorGrupo[];
}

export {
    getCursos,
    ResultadoCurso,
    PromediosCurso,
    ResultadosPorProfesor,
    ResultadosPorGrupo,
};