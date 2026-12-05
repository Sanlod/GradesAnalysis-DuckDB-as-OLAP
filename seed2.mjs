import duckdb from 'duckdb';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'investigacion.duckdb');
const db = new duckdb.Database(dbPath);
const conn = db.connect();


const sql = `INSERT INTO university (id, name) VALUES (1,'TEC');
    INSERT INTO degree (id, name, university_id) VALUES (1, 'Computación', 1);
    INSERT INTO studentXdegree (student_id, degree_id) VALUES (1,1);
`;

conn.exec(sql, (err) => {
  if (err) {
    console.error("Error insertando datos:", err);
  } else {
    console.log("Se insertaron manin");
  }
  conn.close();
});
