"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { obtenerMetricasEstudianteAction } from "./action";

const COLORES = ["#22c55e", "#ef4444"];

export default function AnaliticaEstudianteCliente({ estudiantes, inicial }: any) {
  const [estudianteSel, setEstudianteSel] = useState(estudiantes[0]?.id || "");
  const [data, setData] = useState<any>(inicial);
  const [cargando, setCargando] = useState(false);

  const manejarCambioEstudiante = async (id: string) => {
    setEstudianteSel(id);
    setCargando(true);
    const res = await obtenerMetricasEstudianteAction(id);
    if (res.success) {
      setData(res.data);
    }
    setCargando(false);
  };

  const datosPie = data ? [
    { name: "Aprobados", value: data.cursos_aprobados },
    { name: "Reprobados", value: data.cursos_reprobados },
  ] : [];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">Analítica Académica por Estudiante</h1>

      {/* estudiante*/}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200 w-full md:w-96">
        <label className="block text-sm font-medium text-gray-700 mb-1">Seleccionar Estudiante</label>
        <select
          className="border rounded p-2 text-sm w-full text-black bg-white"
          value={estudianteSel}
          onChange={(e) => manejarCambioEstudiante(e.target.value)}
        >
          {estudiantes?.map((e: any) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
      </div>

      {data && !cargando ? (
        <>
          {/* kpis */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <span className="text-xs font-semibold text-gray-400 uppercase">Cursos Totales Llevados</span>
              <p className="text-3xl font-bold text-gray-800 mt-1">{data.cursos_totales}</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <span className="text-xs font-semibold text-gray-400 uppercase">Cursos Aprobados</span>
              <p className="text-3xl font-bold text-emerald-600 mt-1">{data.cursos_aprobados}</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <span className="text-xs font-semibold text-gray-400 uppercase">Cursos Reprobados</span>
              <p className="text-3xl font-bold text-red-600 mt-1">{data.cursos_reprobados}</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
              <span className="text-xs font-semibold text-gray-400 uppercase">Promedio Ponderado General</span>
              <p className="text-3xl font-bold text-blue-600 mt-1">{data.promedio_ponderado}</p>
            </div>
          </div>

          {/* grafico */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* notas por curso */}
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-lg font-semibold mb-4 text-gray-700">Notas Obtenidas por Curso</h2>
              <div className="w-full h-[300px]">
                {data.cursos.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.cursos} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                      <XAxis dataKey="curso" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="nota" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                    Sin registros de cursos para este estudiante.
                  </div>
                )}
              </div>
            </div>

            {/*  curso Aprobados vs Reprobados */}
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-lg font-semibold mb-4 text-gray-700">Tasa de Aprobación vs. Reprobación</h2>
              <div className="w-full h-[300px]">
                {data.cursos_totales > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={datosPie}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {datosPie.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORES[index % COLORES.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                    Sin cursos matriculados.
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-gray-500 text-center py-12">Cargando métricas...</div>
      )}
    </div>
  );
}