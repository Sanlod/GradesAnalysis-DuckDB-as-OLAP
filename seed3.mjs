import duckdb from "duckdb";
import path from "path";

const dbPath = path.resolve(process.cwd(), "investigacion.duckdb");
const db = new duckdb.Database(dbPath);
const conn = db.connect();

const sql = `
BEGIN TRANSACTION;

INSERT OR IGNORE INTO tutor (id, name, performance)
VALUES
    (1, 'Ana Torres', 0),
    (2, 'Carlos Mora', 0);

INSERT OR IGNORE INTO course (id, name, credits)
VALUES (2, 'Arquitectura de Software', 3);

INSERT OR IGNORE INTO grupo
    (id, period, course_id, name, tutor_id, tutor_performance, date)
VALUES
    (2, 'IIS2026', 1, 'GR41', 1, 92, current_date),
    (3, 'IIS2026', 2, 'GR42', 2, 88, current_date);

COMMIT;
`;

conn.exec(sql, (error) => {
    if (error) {
        console.error("Error insertando profesores:", error);
        process.exitCode = 1;
    } else {
        console.log("Profesores y grupos insertados");
    }

    conn.close((closeError) => {
        if (closeError) {
            console.error("Error cerrando DuckDB:", closeError);
            process.exitCode = 1;
        }
    });
});
