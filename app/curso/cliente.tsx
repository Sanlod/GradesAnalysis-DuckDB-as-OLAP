"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import { getPromediosCurso, getResultadoCurso, getResultadosPorGrupo, getResultadosPorProfesor} from "./action";

interface Curso {
  id: number;
  name: string;
}

interface Filtros {
  curso: number;
  fechaInicio: Date | null;
  fechaFin: Date | null;
  profesor: number | null;
  grupo: number | null;
}

export default function MostrarStats({ cursos }: { cursos: Curso[] }) {
  const [filtros, setFiltros] = useState<Filtros>({
    curso: cursos.length > 0 ? cursos[0].id : 0,
    fechaInicio: null,
    fechaFin: null,
    profesor: null,
    grupo: null,
  });

  const [resultadoCurso, setResultadoCurso] = useState<any>(null);
  const [promediosCurso, setPromediosCurso] = useState<any>(null);
  const [resultadosProfesor, setResultadosProfesor] = useState<any[]>([]);
  const [resultadosGrupo, setResultadosGrupo] = useState<any[]>([]);

  const actualizaFiltros = <K extends keyof Filtros>(campo: K, dato: Filtros[K]) => {
    setFiltros((prev) => ({ ...prev, [campo]: dato }));
  };

  const filtrar = async () => {
    if (!filtros.curso) {
      alert("Debe escoger un curso.");
      return;
    }

    const ambosFechas = filtros.fechaInicio !== null && filtros.fechaFin !== null;
    const ningunaFecha = filtros.fechaInicio === null && filtros.fechaFin === null;

    if (!ambosFechas && !ningunaFecha) {
      alert("Seleccione ambas fechas o ninguna.");
      return;
    }

    const [resCurso, resPromedios, resProfesor, resGrupo] = await Promise.all([
      getResultadoCurso(filtros),
      getPromediosCurso(filtros),
      getResultadosPorProfesor(filtros),
      getResultadosPorGrupo(filtros),
    ]);

    setResultadoCurso(resCurso ?? null);
    setPromediosCurso(resPromedios ?? null);
    setResultadosProfesor(resProfesor ?? []);
    setResultadosGrupo(resGrupo ?? []);
  };

  const porcentajeAprobados = Number(resultadoCurso?.resultado ?? 0);
  const notaPromedio = Number(promediosCurso?.promedioNota ?? 0);
  const asistenciaPromedio = Number(promediosCurso?.promedioAsistencia ?? 0);
  const performancePromedio = Number(promediosCurso?.promedioPerformance ?? 0);

  const promedioNotasData = resultadosGrupo.map((item) => ({
    nombre: item.grupo,
    promedio: Number(item.promedioNota ?? 0),
  }));

  const evolucionTiempo = resultadosGrupo.length > 0
    ? resultadosGrupo.map((item, index) => ({
        fecha: `Grupo ${index + 1}`,
        promedio: Number(item.promedioNota ?? 0),
      }))
    : [];

  return (
    <div className="w-full min-h-80 bg-gray-50 p-4 rounded-lg mt-8 shadow space-y-6 text-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Seleccione curso:</label>
          <select
            value={filtros.curso}
            onChange={(e) => actualizaFiltros("curso", Number(e.target.value))}
            className="w-full p-2 rounded border border-gray-300 bg-white text-black"
          >
            {cursos.map((curso) => (
              <option key={curso.id} value={curso.id}>
                {curso.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Profesor (opcional):</label>
          <input
            type="number"
            value={filtros.profesor ?? ""}
            onChange={(e) =>
              actualizaFiltros("profesor", e.target.value === "" ? null : Number(e.target.value))
            }
            className="w-full p-2 rounded border border-gray-300 bg-white text-black"
            placeholder="ID del profesor"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Grupo (opcional):</label>
          <input
            type="number"
            value={filtros.grupo ?? ""}
            onChange={(e) =>
              actualizaFiltros("grupo", e.target.value === "" ? null : Number(e.target.value))
            }
            className="w-full p-2 rounded border border-gray-300 bg-white text-black"
            placeholder="ID del grupo"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:col-span-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de inicio</label>
            <input
              type="date"
              onChange={(e) => {
                const valor = e.currentTarget.value;
                actualizaFiltros(
                  "fechaInicio",
                  valor ? new Date(`${valor}T00:00:00`) : null
                );
              }}
              className="w-full p-2 rounded border border-gray-300 bg-white text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de fin</label>
            <input
              type="date"
              onChange={(e) => {
                const valor = e.currentTarget.value;
                actualizaFiltros(
                  "fechaFin",
                  valor ? new Date(`${valor}T00:00:00`) : null
                );
              }}
              className="w-full p-2 rounded border border-gray-300 bg-white text-black"
            />
          </div>
        </div>
      </div>

      <button onClick={filtrar} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Filtrar
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded p-4 shadow border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">% aprobación</p>
          <p className="text-2xl font-bold">{Math.trunc(porcentajeAprobados)}%</p>
        </div>

        <div className="bg-white rounded p-5 shadow border border-gray-200 md:col-span-1">
          <p className="text-sm text-gray-500">Promedio general</p>
          <p className="text-4xl font-bold mt-2 text-gray-900">{Math.trunc(notaPromedio)}</p>
          <p className="text-sm text-gray-500 mt-1">Puntaje promedio del curso</p>
        </div>

        <div className="bg-white rounded p-4 shadow">
          <p className="text-sm text-gray-500">Estudiantes</p>
          <p className="text-2xl font-bold">{resultadoCurso?.cantEstudiantes ?? 0}</p>
        </div>

        <div className="bg-white rounded p-4 shadow">
          <p className="text-sm text-gray-500">Asistencia promedio</p>
          <p className="text-2xl font-bold">{Math.trunc(asistenciaPromedio)}%</p>
        </div>

        <div className="bg-white rounded p-4 shadow">
          <p className="text-sm text-gray-500">Performance promedio</p>
          <p className="text-2xl font-bold">{Math.trunc(performancePromedio)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded p-4 shadow">
          <h3 className="text-lg font-semibold mb-4">Promedio de notas por grupo</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={promedioNotasData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="promedio" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded p-4 shadow">
          <h3 className="text-lg font-semibold mb-4">Rendimiento por profesor</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resultadosProfesor}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="profesor" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="promedioNota" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded p-4 shadow">
        <h3 className="text-lg font-semibold mb-4">Comparativa del promedio por grupo</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={evolucionTiempo}>
              <defs>
                <linearGradient id="promedioFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="fecha" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Area type="monotone" dataKey="promedio" stroke="#7c3aed" strokeWidth={3} fill="url(#promedioFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}