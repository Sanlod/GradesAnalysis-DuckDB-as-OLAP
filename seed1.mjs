import duckdb from 'duckdb';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'investigacion.duckdb');
const db = new duckdb.Database(dbPath);
const conn = db.connect();


const sql = `
INSERT INTO headquarter (id, name) VALUES (1, 'San José');
INSERT INTO student (id, name, performance, headquarter_id, school_grade, highschool_grade) VALUES (1, 'José Castro', 0, 1, 90, 88);
INSERT INTO course (id, name, credits) VALUES (1, 'Bases de datos 2', 3);
INSERT INTO course (id, name, credits) VALUES (2, 'Análisis de algoritmos', 4);
INSERT INTO grupo (id, name, period, course_id, tutor_performance, date) VALUES (1, 'GR40', 'IIS2026', 1, 0, current_date);
INSERT INTO grupo (id, name, period, course_id, tutor_performance, date) VALUES (2, 'GR40', 'IIS2026', 2, 0, current_date);
INSERT INTO studentXgrupo (student_id, grupo_id, assistance, grade) VALUES (1,1,0,0);
INSERT INTO studentXgrupo (student_id, grupo_id, assistance, grade) VALUES (1,2,0,0);
`;

conn.exec(sql, (err) => {
  if (err) {
    console.error("Error insertando datos:", err);
  } else {
    console.log("Se insertaron manin");
  }
  conn.close();
});
