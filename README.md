# Grades Analysis: DuckDB as an OLAP engine

An academic management and analytics dashboard built to explore **DuckDB as an analytical (OLAP) database**. It answers questions such as: what is the approval rate per campus, degree or course? How do students perform across school, high school and university? How do groups and professors compare?

The project was developed as a research assignment for a **Databases II** course. All data in the repository is synthetic.

## Features

The home page lets you pick a student or a professor and jump to the analytics dashboards.

| Page | What it shows |
|---|---|
| **Student profile** | Courses, grades and attendance of a student, with the ability to edit them |
| **Professor profile** | Groups taught by a professor and their performance score, editable |
| **Performance analytics** | Average grade across three stages (school, high school, university), overall and per student |
| **Individual analytics** | Grades obtained per course for a selected student |
| **Group analytics** | Average grade per group and approval vs. failure rate, filterable by professor and group |
| **Campus statistics** | Approval rate, grade variation and averages per campus, with date filters |
| **Degree statistics** | The same metrics per degree, with date filters |
| **Course statistics** | The same metrics per course, filterable by professor, group and date range |

Charts are rendered with Recharts (bar, line, area and pie).

Metrics follow these rules: a grade of **70 or higher** counts as passing. In the campus and degree statistics, an enrollment is counted as *approved* only with a grade of at least 70 **and** attendance of at least 85.

## Data model

A normalized relational schema is created automatically on first run. The `studentXgrupo` table (grade and attendance per student and group) acts as the central fact table that the analytical queries aggregate over.

```text
university ──< degree >──< courseXdegree >── course
                  │                            │
          studentXdegree                     grupo ──> tutor
                  │                            │
              student ──< studentXgrupo >──────┘
                  │
             headquarter
```

Analytical queries use DuckDB SQL with aggregations (`AVG`, `SUM(CASE ...)`, `COUNT(DISTINCT ...)`), CTEs, `GROUP BY` and joins across these tables.

## Tech stack

- **Database:** DuckDB (embedded, stored in a single `investigacion.duckdb` file)
- **Framework:** Next.js 16 (App Router, Server Actions) with React 19 and TypeScript
- **UI:** Tailwind CSS 4 and Recharts
- **Architecture:** data access objects in `backend/` (one per analytical area), called from Server Actions in `app/`

## Project structure

```text
.
├── app/                      # Pages and Server Actions, one folder per dashboard
│   ├── start/                # Home page
│   ├── perfilEstudiante/     # Student profile
│   ├── perfilProfesor/       # Professor profile
│   ├── analiticaRendimiento/ # Performance across school stages
│   ├── analiticaIndividual/  # Per-student analytics
│   ├── analiticaGrupos/      # Group analytics
│   ├── sede/                 # Campus statistics
│   ├── carrera/              # Degree statistics
│   └── curso/                # Course statistics
├── backend/                  # DuckDB connection, schema and DAOs
├── public/                   # Static assets
└── seed*.mjs                 # Scripts that load synthetic sample data
```

## Running it locally

**Requirements:** Node.js and npm.

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the app once** so the database file and its tables are created. Open `http://localhost:3000` in the browser (it redirects to `/start`), then stop the server with `Ctrl+C`.

   ```bash
   npm run dev
   ```

3. **Load sample data.** `seedCarrera.mjs` is the most complete dataset (4 campuses, 2 universities, 3 degrees, 24 students and 48 enrollments) and works with every dashboard:

   ```bash
   node seedCarrera.mjs
   ```

4. **Start the app again** and explore:

   ```bash
   npm run dev
   ```

Notes:

- DuckDB allows only one process to open the database file for writing, so **stop the dev server before running a seed script**.
- Every `seed*.mjs` script (except `seed1`, `seed2` and `seed3`, which are small early test scripts) **deletes all existing data** before inserting its own. They are alternative datasets for testing specific dashboards, not steps to run in sequence.
- The database file is listed in `.gitignore`, so it is created locally and never committed.

## Disclaimer

This is a research project focused on exploring DuckDB for analytical workloads. It was not designed or hardened for production or for security. In particular:

The app has no authentication or authorization.
Some SQL queries are built with string interpolation instead of parameterized queries, so they are not protected against SQL injection.

It is intended to run locally with the synthetic sample data included in the seed scripts. Do not expose it to the internet or load real student data into it.

## Team
Built by a team of four for the Databases II course:

- Josué Herrera Zúñiga
- Santiago Ramírez Herrera
- Alejandro Herrera Gutiérrez
- Morelia Ramírez Torres

> This repository is a copy of the original project, which lives in a private repository.
