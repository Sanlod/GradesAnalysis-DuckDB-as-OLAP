import { queryDB } from "./db";

interface RendimientoGrupo {
    id: number;
    tutor_performance: number;
}

async function getAllProfesores() {
    return await queryDB("SELECT * FROM tutor");
}

async function getProfesorById(id: number) {
    const result = await queryDB(`SELECT * FROM tutor WHERE id = ${id}`);
    return result[0];
}

async function gruposDeProfesor(id: number) {
    return await queryDB(`
        SELECT
            g.id,
            g.name AS group_name,
            g.period,
            g.tutor_performance,
            c.id AS course_id,
            c.name AS course_name,
            c.credits
        FROM grupo g
        JOIN course c ON c.id = g.course_id
        WHERE g.tutor_id = ${id}
        ORDER BY g.period DESC, c.name
    `);
}

async function actualizarRendimientoGruposDeProfesor(
    profesorId: number,
    gruposModificados: RendimientoGrupo[]
) {
    for (const grupo of gruposModificados) {
        await queryDB(`
            UPDATE grupo
            SET tutor_performance = ${grupo.tutor_performance}
            WHERE id = ${grupo.id}
              AND tutor_id = ${profesorId}
        `);
    }
}

export {
    getAllProfesores,
    getProfesorById,
    gruposDeProfesor,
    actualizarRendimientoGruposDeProfesor,
};
