import duckdb from "duckdb";
import path from "path";

const dbPath = path.resolve(process.cwd(), "investigacion.duckdb");

let dbInstance: duckdb.Database | null = null;

function getDB(): duckdb.Database {
  if (!dbInstance) {
    dbInstance = new duckdb.Database(dbPath);
  }
  return dbInstance;
}

export const queryDB = (sql: string, params: any[] = []): Promise<unknown[]> => {
  return new Promise((resolve, reject) => {
    try {
      const db = getDB();
      db.all(sql, ...params, (err, res) => {
        if (err) {
          if (err.message?.includes("closed") || err.message?.includes("Connection")) {
            dbInstance = null;
          }
          return reject(err);
        }
        resolve(res || []);
      });
    } catch (error) {
      dbInstance = null;
      reject(error);
    }
  });
};

export const execDB = (sql: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      const db = getDB();
      db.exec(sql, (err) => {
        if (err) return reject(err);
        resolve();
      });
    } catch (error) {
      dbInstance = null;
      reject(error);
    }
  });
};

export const iniciarEsquema = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS university (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS degree (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        university_id INTEGER REFERENCES university(id)
    );
    CREATE TABLE IF NOT EXISTS course (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        credits INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS courseXdegree (
        course_id INTEGER REFERENCES course(id),
        degree_id INTEGER REFERENCES degree(id),
        PRIMARY KEY (course_id, degree_id)
    );
    CREATE TABLE IF NOT EXISTS tutor (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        performance INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS grupo (
        id INTEGER PRIMARY KEY,
        period TEXT NOT NULL,
        course_id INTEGER REFERENCES course(id),
        name TEXT NOT NULL,
        tutor_id INTEGER REFERENCES tutor(id),
        tutor_performance INTEGER NOT NULL,
        date DATE NOT NULL
    );
    CREATE TABLE IF NOT EXISTS headquarter (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS student (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        performance INTEGER NOT NULL,
        headquarter_id INTEGER REFERENCES headquarter(id),
        school_grade INTEGER,
        highschool_grade INTEGER
    );
    CREATE TABLE IF NOT EXISTS studentXdegree (
        student_id INTEGER REFERENCES student(id),
        degree_id INTEGER REFERENCES degree(id),
        PRIMARY KEY (student_id, degree_id)
    );
    CREATE TABLE IF NOT EXISTS studentXgrupo (
        student_id INTEGER REFERENCES student(id),
        grupo_id INTEGER REFERENCES grupo(id),
        PRIMARY KEY (student_id, grupo_id),
        assistance INTEGER NOT NULL,
        grade INTEGER NOT NULL
    );
  `;

  await execDB(sql);
};