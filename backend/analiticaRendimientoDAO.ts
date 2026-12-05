import { queryDB } from "./db";

export interface EstudianteSeleccion {
    id: number;
    name: string;
}

export interface RendimientoEtapas {
    escuela: number | null;
    colegio: number | null;
    universidad: number | null;
}

export interface RendimientoEstudiante extends RendimientoEtapas {
    id: number;
    name: string;
}

export async function getEstudiantesParaSeleccion():
    Promise<EstudianteSeleccion[]> {

    const estudiantes = await queryDB(`
        SELECT id, name
        FROM student
        ORDER BY name
    `);

    return estudiantes as EstudianteSeleccion[];
}

export async function getRendimientoEstudiante(
    id: number
): Promise<RendimientoEstudiante | undefined> {

    if (!Number.isInteger(id)) {
        return undefined;
    }
    //el CAST(sg.grade AS DOUBLE) convierte a decimal antes de calcular el promedio
    const resultado = await queryDB(`
        SELECT
            s.id,
            s.name,
            s.school_grade AS escuela,
            s.highschool_grade AS colegio,
            ROUND(AVG(CAST(sg.grade AS DOUBLE)), 2) AS universidad
        FROM student s
        LEFT JOIN studentXgrupo sg
            ON sg.student_id = s.id
        WHERE s.id = ${id}
        GROUP BY
            s.id,
            s.name,
            s.school_grade,
            s.highschool_grade
    `);

    return (resultado as RendimientoEstudiante[])[0];
}

export async function getRendimientoGeneral():
    Promise<RendimientoEtapas> {

    const resultado = await queryDB(`
        WITH promedio_universitario AS (
            SELECT
                student_id,
                AVG(CAST(grade AS DOUBLE)) AS universidad
            FROM studentXgrupo
            GROUP BY student_id
        )
        SELECT
            ROUND(AVG(CAST(s.school_grade AS DOUBLE)), 2) AS escuela,
            ROUND(AVG(CAST(s.highschool_grade AS DOUBLE)), 2) AS colegio,
            ROUND(AVG(pu.universidad), 2) AS universidad
        FROM student s
        LEFT JOIN promedio_universitario pu
            ON pu.student_id = s.id
    `);

    return (resultado as RendimientoEtapas[])[0] ?? {
        escuela: null,
        colegio: null,
        universidad: null,
    };
}
