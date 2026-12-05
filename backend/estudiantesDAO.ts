import {queryDB, conn} from './db';

interface Grupo {
    id: number;
    name: string;
    credits: number;
    grade: number;
    assistance: number;
    course_name: string;
    period: string;
}

async function getallEstudiantes() {
    return await queryDB('SELECT * FROM student');
}
async function getEstudianteById(id: number) {
    const result = await queryDB(`SELECT * FROM student WHERE id = ${id}`);
    return result[0];
}
async function carrerasDeEstudiante(id: number) {
    const result = await queryDB(`SELECT * FROM degree d 
        JOIN studentXdegree sd 
        ON d.id = sd.degree_id 
        WHERE sd.student_id = ${id}`); 
    return result;
}
async function gruposDeEstudiante(id: number) {
    const result = await queryDB(`SELECT sg.grade, sg.assistance, g.*, c.credits, c.name AS course_name
        FROM grupo g 
        JOIN studentXgrupo sg 
        ON g.id = sg.grupo_id
        JOIN course c
        ON g.course_id = c.id 
        WHERE sg.student_id = ${id}`); 
        console.log('Grupos leídos de DuckDB:', JSON.stringify(result));
    return result;
}
async function actualizarGruposDeEstudiante(studentId: number, gruposModificados: Grupo[]) {
    for (const grupo of gruposModificados) {
        await queryDB(`UPDATE studentXgrupo
            SET grade = ${grupo.grade}, assistance = ${grupo.assistance}
            WHERE student_id = ${studentId} AND grupo_id = ${grupo.id}`);
    }
    await queryDB('CHECKPOINT');

}
async function promediarPerformance(id:number){
    await queryDB(
        `UPDATE student s
        SET performance = promedio
        FROM(
            SELECT (AVG(grade + assistance)/2.0) as promedio
            FROM studentXgrupo sg 
            WHERE sg.student_id = ${id}
        )
        WHERE s.id = ${id}`
    );
}
async function getSede(sedeId: number){
    const result = await queryDB(
        `SELECT name FROM headquarter WHERE id = ${sedeId};`
    );
    return (result[0] as { name: string } | undefined)?.name;
}

export {getallEstudiantes, getEstudianteById, carrerasDeEstudiante, gruposDeEstudiante, actualizarGruposDeEstudiante, promediarPerformance, getSede};