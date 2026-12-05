import { queryDB } from "./db";

export async function getMetricasEstudiante(studentId?: number) {
  if (!studentId) return null;

  const sqlResumen = `
    SELECT 
      s.id,
      s.name AS nombre_estudiante,
      CAST(COUNT(sg.grupo_id) AS INTEGER) AS cursos_totales,
      CAST(COALESCE(SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END), 0) AS INTEGER) AS cursos_aprobados,
      CAST(COALESCE(SUM(CASE WHEN sg.grade < 70 THEN 1 ELSE 0 END), 0) AS INTEGER) AS cursos_reprobados,
      COALESCE(ROUND(
        SUM(CAST(sg.grade AS DOUBLE) * CAST(c.credits AS DOUBLE)) / 
        NULLIF(SUM(CAST(c.credits AS DOUBLE)), 0), 2
      ), 0) AS promedio_ponderado
    FROM student s
    LEFT JOIN studentXgrupo sg ON s.id = sg.student_id
    LEFT JOIN grupo g ON sg.grupo_id = g.id
    LEFT JOIN course c ON g.course_id = c.id
    WHERE s.id = ${studentId}
    GROUP BY s.id, s.name;
  `;

  const sqlCursos = `
    SELECT 
      c.name AS curso,
      c.credits AS creditos,
      g.name AS grupo,
      CAST(sg.grade AS DOUBLE) AS nota,
      CASE WHEN sg.grade >= 70 THEN 'Aprobado' ELSE 'Reprobado' END AS estado
    FROM studentXgrupo sg
    JOIN grupo g ON sg.grupo_id = g.id
    JOIN course c ON g.course_id = c.id
    WHERE sg.student_id = ${studentId}
    ORDER BY c.name;
  `;

  const resumenRows: any[] = (await queryDB(sqlResumen)) as any[];
  const cursosRows: any[] = (await queryDB(sqlCursos)) as any[];

  if (resumenRows.length === 0) return null;

  const r = resumenRows[0];
  const cursos = cursosRows.map((c) => ({
    curso: String(c.curso),
    creditos: Number(c.creditos || 0),
    grupo: String(c.grupo),
    nota: Number(c.nota || 0),
    estado: String(c.estado),
  }));

  return {
    id: Number(r.id),
    nombre_estudiante: String(r.nombre_estudiante),
    cursos_totales: Number(r.cursos_totales || 0),
    cursos_aprobados: Number(r.cursos_aprobados || 0),
    cursos_reprobados: Number(r.cursos_reprobados || 0),
    promedio_ponderado: Number(r.promedio_ponderado || 0),
    cursos,
  };
}

export async function getAllEstudiantes() {
  const sql = `SELECT id, name FROM student ORDER BY name;`;
  const rows: any[] = (await queryDB(sql)) as any[];
  return rows.map((e) => ({
    id: Number(e.id),
    name: String(e.name),
  }));
}