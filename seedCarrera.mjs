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

      -- 1. Entidades Raíz Geográficas e Institucionales
      INSERT OR IGNORE INTO headquarter (id, name) VALUES
        (1, 'Sede Central'),
        (2, 'Sede Norte'),
        (3, 'Sede Caribe'),
        (4, 'Sede Pacífico');

      INSERT OR IGNORE INTO university (id, name) VALUES
        (1, 'Tecnológico de Costa Rica'),
        (2, 'Universidad de Costa Rica');

      -- 2. Entidades Secundarias (Carreras y Cursos)
      INSERT OR IGNORE INTO degree (id, name, university_id) VALUES
        (1, 'Ingeniería en Computación', 1),
        (2, 'Administración de Tecnologías de Información', 1),
        (3, 'Ciencias de la Computación', 2);

      INSERT OR IGNORE INTO tutor (id, name, performance) VALUES
        (201, 'Carolina Soto', 90),
        (202, 'Ricardo Mora', 80);

      INSERT OR IGNORE INTO course (id, name, credits) VALUES
        (201, 'Programación Avanzada', 4),
        (202, 'Estructuras de Datos', 4);

      -- 3. Relaciones Cursos <-> Carreras
      INSERT OR IGNORE INTO courseXdegree (course_id, degree_id) VALUES
        (201, 1), (202, 1), -- Ambas materias para Ingeniería en Computación
        (201, 2),           -- Solo Programación para ATI
        (201, 3), (202, 3); -- Ambas materias para Ciencias de la Computación (UCR)

      -- 4. Creación de Grupos
      INSERT OR IGNORE INTO grupo
        (id, period, course_id, name, tutor_id, tutor_performance, date)
      VALUES
        (201, '2024-II', 201, 'Grupo 01 - Programación', 201, 90, '2024-07-15'),
        (202, '2025-I', 201, 'Grupo 02 - Programación', 202, 80, '2025-01-15'),
        (203, '2025-II', 201, 'Grupo 03 - Programación', 201, 90, '2025-07-15'),
        (204, '2026-I', 201, 'Grupo 04 - Programación', 202, 80, '2026-01-15'),
        (205, '2024-II', 202, 'Grupo 05 - Estructuras', 202, 80, '2024-07-15'),
        (206, '2025-I', 202, 'Grupo 06 - Estructuras', 201, 90, '2025-01-15'),
        (207, '2025-II', 202, 'Grupo 07 - Estructuras', 202, 80, '2025-07-15'),
        (208, '2026-I', 202, 'Grupo 08 - Estructuras', 201, 90, '2026-01-15');

      -- 5. Creación de Estudiantes
      INSERT OR IGNORE INTO student
        (id, name, performance, headquarter_id, school_grade, highschool_grade)
      VALUES
        (201, 'Andrea Solís', 88, 1, 97, 87),
        (202, 'Bruno Alfaro', 89, 2, 84, 86),
        (203, 'Carla Brenes', 72, 3, 75, 95),
        (204, 'David Umaña', 92, 4, 85, 90),
        (205, 'Elisa Camacho', 71, 1, 73, 84),
        (206, 'Fabián Zúñiga', 79, 2, 74, 72),
        (207, 'Gloria Esquivel', 94, 3, 95, 98),
        (208, 'Héctor Badilla', 62, 4, 89, 82),
        (209, 'Irene Sandí', 88, 1, 90, 93),
        (210, 'Jorge Araya', 70, 2, 89, 70),
        (211, 'Karen Villalobos', 93, 3, 72, 71),
        (212, 'Luis Montero', 62, 4, 76, 98),
        (213, 'Mariana Retana', 75, 1, 89, 70),
        (214, 'Néstor Picado', 89, 2, 80, 84),
        (215, 'Olga Barrantes', 72, 3, 86, 77),
        (216, 'Pablo Gamboa', 78, 4, 85, 70),
        (217, 'Valeria Quirós', 65, 1, 84, 90),
        (218, 'Rodrigo Obando', 77, 2, 83, 87),
        (219, 'Sara Ulate', 65, 3, 92, 78),
        (220, 'Tadeo Murillo', 80, 4, 94, 77),
        (221, 'Úrsula Cascante', 92, 1, 79, 70),
        (222, 'Víctor Hidalgo', 64, 2, 88, 94),
        (223, 'Wendy Lobo', 66, 3, 82, 73),
        (224, 'Ximena Porras', 78, 4, 82, 72);

      -- 6. Asignación de Estudiantes a Carreras (Matrícula de la carrera)
      INSERT OR IGNORE INTO studentXdegree (student_id, degree_id) VALUES
        -- Estudiantes 201 a 210 en Ingeniería en Computación
        (201, 1), (202, 1), (203, 1), (204, 1), (205, 1),
        (206, 1), (207, 1), (208, 1), (209, 1), (210, 1),
        -- Estudiantes 211 a 217 en ATI
        (211, 2), (212, 2), (213, 2), (214, 2), (215, 2), (216, 2), (217, 2),
        -- Estudiantes 218 a 224 en Ciencias de la Computación
        (218, 3), (219, 3), (220, 3), (221, 3), (222, 3), (223, 3), (224, 3);

      -- 7. Registro de Notas y Asistencia por Estudiante en cada Grupo
      INSERT OR IGNORE INTO studentXgrupo
        (student_id, grupo_id, assistance, grade)
      VALUES
        (222, 201, 66, 53), (223, 201, 45, 52), (224, 201, 52, 65),
        (201, 201, 80, 82), (202, 201, 76, 77), (203, 201, 60, 56),
        (203, 202, 68, 58), (204, 202, 59, 63), (205, 202, 46, 51),
        (206, 202, 53, 67), (207, 202, 82, 72), (208, 202, 45, 53),
        (208, 203, 81, 73), (209, 203, 50, 64), (210, 203, 61, 61),
        (211, 203, 80, 89), (212, 203, 70, 70), (213, 203, 82, 90),
        (213, 204, 59, 60), (214, 204, 65, 76), (215, 204, 76, 77),
        (216, 204, 51, 65), (217, 204, 82, 69), (218, 204, 85, 71),
        (218, 205, 45, 44), (219, 205, 52, 54), (220, 205, 45, 49),
        (221, 205, 45, 52), (222, 205, 65, 71), (223, 205, 53, 43),
        (223, 206, 87, 75), (224, 206, 70, 72), (201, 206, 46, 58),
        (202, 206, 51, 59), (203, 206, 55, 69), (204, 206, 74, 77),
        (204, 207, 66, 76), (205, 207, 89, 77), (206, 207, 68, 55),
        (207, 207, 62, 71), (208, 207, 51, 56), (209, 207, 73, 61),
        (209, 208, 82, 73), (210, 208, 61, 70), (211, 208, 77, 70),
        (212, 208, 96, 82), (213, 208, 93, 88), (214, 208, 62, 63);

      COMMIT;
    `);

    console.log("Seed completado exitosamente: Datos institucionales, carreras y métricas guardados.");
  } catch (error) {
    console.error("Error guardando datos del seed:", error);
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