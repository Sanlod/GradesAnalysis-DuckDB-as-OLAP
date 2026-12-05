import duckdb from "duckdb";
import path from "path";

const dbPath = path.resolve(process.cwd(), "investigacion.duckdb");
const db = new duckdb.Database(dbPath);

const exec = (sql) =>
  new Promise((resolve, reject) => {
    db.exec(sql, (err) => (err ? reject(err) : resolve()));
  });

async function poblarEstudiantes() {
  console.log("🌱 Poblando base de datos con escenarios para Analítica de Estudiantes...");

  try {
    await exec(`
      DELETE FROM studentXgrupo;
      DELETE FROM studentXdegree;
      DELETE FROM grupo;
      DELETE FROM courseXdegree;
      DELETE FROM degree;
      DELETE FROM course;
      DELETE FROM tutor;
      DELETE FROM student;
      DELETE FROM headquarter;

      INSERT INTO headquarter (id, name) VALUES (1, 'Sede Central');

      INSERT INTO tutor (id, name, performance) VALUES 
        (1, 'Dr. Roberto Gómez', 90),
        (2, 'Dra. María Elena Ríos', 85);

      INSERT INTO course (id, name, credits) VALUES 
        (101, 'Bases de Datos 2', 4),
        (102, 'Estructuras de Datos', 4),
        (103, 'Probabilidades', 3),
        (104, 'Arquitectura de Computadoras', 4);

      INSERT INTO grupo (id, period, course_id, name, tutor_id, tutor_performance, date) VALUES 
        (1, '2026-I', 101, 'Grupo 01 - BD2', 1, 90, '2026-03-01'),
        (2, '2026-I', 102, 'Grupo 01 - ED', 1, 92, '2026-03-01'),
        (3, '2026-I', 103, 'Grupo 01 - PROBA', 2, 85, '2026-03-01'),
        (4, '2026-I', 104, 'Grupo 01 - ARQUI', 2, 88, '2026-03-01');

      INSERT INTO student (id, name, performance, headquarter_id, school_grade, highschool_grade) VALUES 
        (1, 'Ana Sofía Brenes', 95, 1, 95, 92),
        (2, 'Carlos Alvarado', 85, 1, 90, 88),
        (3, 'Luis Fernando Mora', 50, 1, 75, 70);

      INSERT INTO studentXgrupo (student_id, grupo_id, assistance, grade) VALUES 
        --  Sofía Brenes (Excelente rendimiento: 3 cursos matriculados, 3 aprobados)
        (1, 1, 100, 95),  -- BD2 (4 crs): 95
        (1, 2, 98,  90),  -- ED  (4 crs): 90
        (1, 3, 95,  88),  -- PROBA (3 crs): 88

        (2, 1, 90, 85),   -- BD2 (4 crs): 85 (Aprobado)
        (2, 3, 75, 55),   -- PROBA (3 crs): 55 (Reprobado)
        (2, 4, 88, 78),   -- ARQUI (4 crs): 78 (Aprobado)

        (3, 1, 60, 45),   -- BD2 (4 crs): 45 (Reprobado)
        (3, 2, 50, 58);   -- ED  (4 crs): 58 (Reprobado)
    `);

    console.log("✅ ¡Datos de analítica de estudiantes guardados correctamente!");
  } catch (error) {
    console.error("❌ Error al insertar datos:", error);
  } finally {
    db.close();
  }
}

poblarEstudiantes();