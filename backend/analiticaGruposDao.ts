import { queryDB } from "./db";

export async function getMetricasGrupos(tutorId?: number, grupoId?: number) {
  let whereConditions: string[] = [];
  if (tutorId) whereConditions.push(`g.tutor_id = ${tutorId}`);
  if (grupoId) whereConditions.push(`g.id = ${grupoId}`);

  const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : "";

  const sql = `
    SELECT 
      g.id AS id,
      g.name AS nombre_grupo,
      c.name AS course_name,
      t.name AS tutor_nombre,
      COALESCE(ROUND(AVG(CAST(sg.grade AS DOUBLE)), 2), 0) AS promedio_notas,
      COALESCE(SUM(CASE WHEN sg.grade >= 70 THEN 1 ELSE 0 END), 0) AS aprobados,
      COALESCE(SUM(CASE WHEN sg.grade < 70 THEN 1 ELSE 0 END), 0) AS reprobados,
      COUNT(sg.student_id) AS total_estudiantes
    FROM grupo g
    JOIN course c ON g.course_id = c.id
    JOIN tutor t ON g.tutor_id = t.id
    LEFT JOIN studentXgrupo sg ON g.id = sg.grupo_id
    ${whereClause}
    GROUP BY g.id, g.name, c.name, t.name
    ORDER BY g.name;
  `;

  const rows: any[] = (await queryDB(sql)) as any[];

  return rows.map((r) => ({
    id: Number(r.id),
    nombre_grupo: String(r.nombre_grupo),
    course_name: String(r.course_name),
    tutor_nombre: String(r.tutor_nombre),
    promedio_notas: Number(r.promedio_notas || 0),
    aprobados: Number(r.aprobados || 0),
    reprobados: Number(r.reprobados || 0),
    total_estudiantes: Number(r.total_estudiantes || 0),
  }));
}

export async function getAllGrupos(tutorId?: number) {
  const whereClause = tutorId ? `WHERE g.tutor_id = ${tutorId}` : "";

  const sql = `
    SELECT 
      g.id AS id,
      g.name AS nombre,
      c.name AS course_name,
      g.tutor_id
    FROM grupo g
    JOIN course c ON g.course_id = c.id
    ${whereClause}
    ORDER BY g.name;
  `;

  const rows: any[] = (await queryDB(sql)) as any[];

  return rows.map((g) => ({
    id: Number(g.id),
    nombre: String(g.nombre),
    course_name: String(g.course_name),
    tutor_id: Number(g.tutor_id),
  }));
}