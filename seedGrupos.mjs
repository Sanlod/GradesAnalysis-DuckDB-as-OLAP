import duckdb from "duckdb";
import path from "path";

const dbPath = path.resolve(process.cwd(), "investigacion.duckdb");
const db = new duckdb.Database(dbPath);

const exec = (sql) =>
  new Promise((resolve, reject) => {
    db.exec(sql, (err) => (err ? reject(err) : resolve()));
  });

async function poblar() {

  try {
    await exec(`
      -- 1. Limpieza de tablas (de hijas a padres)
      DELETE FROM studentXgrupo;
      DELETE FROM studentXdegree;
      DELETE FROM grupo;
      DELETE FROM courseXdegree;
      DELETE FROM degree;
      DELETE FROM course;
      DELETE FROM tutor;
      DELETE FROM student;
      DELETE FROM headquarter;
      DELETE FROM university;

      INSERT INTO headquarter (id, name) VALUES (1, 'Sede Central');

      INSERT INTO tutor (id, name, performance) VALUES 
        (1, 'Dr. Roberto Gómez', 90),
        (2, 'Dra. María Elena Ríos', 85);

      INSERT INTO course (id, name, credits) VALUES 
        (101, 'Bases de Datos 2', 4),
        (102, 'Estructuras de Datos', 3);

      INSERT INTO grupo (id, period, course_id, name, tutor_id, tutor_performance, date) VALUES 
        (1, '2026-I', 101, 'Grupo 01 - BD2', 1, 90, '2026-03-01'),
        (2, '2026-I', 101, 'Grupo 02 - BD2', 2, 85, '2026-03-01'),
        (3, '2026-I', 102, 'Grupo 01 - ED', 1, 92, '2026-03-01');

      INSERT INTO student (id, name, performance, headquarter_id, school_grade, highschool_grade) VALUES 
        (1, 'Carlos Alvarado', 85, 1, 90, 88),
        (2, 'Ana Sofía Brenes', 95, 1, 95, 92),
        (3, 'Luis Fernando Mora', 50, 1, 75, 70),
        (4, 'Valeria Castro', 60, 1, 80, 78),
        (5, 'Gabriel Sanabria', 78, 1, 82, 85),
        (6, 'Mariana Jimeno', 40, 1, 65, 60);

      INSERT INTO studentXgrupo (student_id, grupo_id, assistance, grade) VALUES 
        (1, 1, 95, 88),
        (2, 1, 100, 96),
        (3, 1, 60, 45),
        (4, 2, 85, 82),
        (5, 2, 70, 58),
        (6, 2, 90, 76),
        (2, 3, 100, 90);
    `);

    console.log("datos guardados");
  } catch (error) {
    console.error("error:", error);
  } finally {
    db.close();
  }
}

poblar();