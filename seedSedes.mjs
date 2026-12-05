import duckdb from "duckdb";
import path from "path";

const dbPath = path.resolve(process.cwd(), "investigacion.duckdb");
const db = new duckdb.Database(dbPath);

const exec = (sql) =>
  new Promise((resolve, reject) => {
    db.exec(sql, (error) => (error ? reject(error) : resolve()));
  });

async function poblar() {
  try {
    await exec(`
      BEGIN TRANSACTION;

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

      INSERT OR IGNORE INTO headquarter (id, name) VALUES
        (1, 'Sede Central'),
        (2, 'Sede Norte'),
        (3, 'Sede Caribe'),
        (4, 'Sede Pacífico');

      INSERT OR IGNORE INTO tutor (id, name, performance) VALUES
        (101, 'Laura Méndez', 88),
        (102, 'Andrés Rojas', 92);

      INSERT OR IGNORE INTO course (id, name, credits) VALUES
        (103, 'Bases de Datos II', 4),
        (104, 'Análisis de Datos', 3);

      INSERT OR IGNORE INTO grupo
        (id, period, course_id, name, tutor_id, tutor_performance, date)
      VALUES
        (101, '2025-I', 103, 'Grupo 01 - BD2', 101, 88, '2025-01-15'),
        (102, '2025-II', 104, 'Grupo 02 - Análisis', 102, 92, '2025-07-15'),
        (103, '2025-I', 103, 'Grupo 03 - BD2', 102, 92, '2025-01-15'),
        (104, '2025-II', 104, 'Grupo 04 - Análisis', 101, 88, '2025-07-15'),
        (105, '2025-I', 103, 'Grupo 05 - BD2', 101, 88, '2025-01-15'),
        (106, '2025-II', 104, 'Grupo 06 - Análisis', 102, 92, '2025-07-15'),
        (107, '2025-I', 103, 'Grupo 07 - BD2', 102, 92, '2025-01-15'),
        (108, '2025-II', 104, 'Grupo 08 - Análisis', 101, 88, '2025-07-15');

      INSERT OR IGNORE INTO student
        (id, name, performance, headquarter_id, school_grade, highschool_grade)
      VALUES
        (101, 'Sofía Vargas', 86, 1, 90, 88),
        (102, 'Mateo Jiménez', 74, 1, 82, 80),
        (103, 'Isabella Quesada', 91, 1, 94, 92),
        (104, 'Daniel Salas', 69, 1, 78, 75),
        (105, 'Valentina Mora', 83, 2, 87, 85),
        (106, 'Sebastián León', 58, 2, 72, 70),
        (107, 'Camila Arias', 95, 2, 96, 93),
        (108, 'Nicolás Rojas', 78, 2, 84, 82),
        (109, 'Lucía Chaves', 64, 3, 76, 74),
        (110, 'Gabriel Solano', 81, 3, 86, 83),
        (111, 'Emma Calderón', 89, 3, 92, 90),
        (112, 'Diego Paniagua', 71, 3, 80, 78),
        (113, 'Martina Herrera', 97, 4, 98, 96),
        (114, 'Samuel Castro', 87, 4, 91, 89),
        (115, 'Julieta Navarro', 55, 4, 70, 68),
        (116, 'Tomás Cordero', 76, 4, 83, 81);

      INSERT OR IGNORE INTO studentXgrupo
        (student_id, grupo_id, assistance, grade)
      VALUES
        (101, 101, 96, 88),
        (102, 101, 82, 67),
        (103, 102, 98, 93),
        (104, 102, 76, 72),
        (105, 103, 91, 81),
        (106, 103, 68, 54),
        (107, 104, 100, 96),
        (108, 104, 85, 74),
        (109, 105, 72, 62),
        (110, 105, 89, 78),
        (111, 106, 95, 86),
        (112, 106, 80, 69),
        (113, 107, 100, 98),
        (114, 107, 92, 87),
        (115, 108, 61, 51),
        (116, 108, 84, 75);

      COMMIT;
    `);

    console.log("Datos de sedes guardados");
  } catch (error) {
    console.error("Error guardando datos de sedes:", error);
    process.exitCode = 1;
  } finally {
    db.close((error) => {
      if (error) {
        console.error("Error cerrando DuckDB:", error);
        process.exitCode = 1;
      }
    });
  }
}

poblar();
