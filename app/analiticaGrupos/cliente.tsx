"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { filtrarMetricasAction } from "./action";

const COLORES_PIE = ["#22c55e", "#ef4444"]; 

export default function AnaliticasCliente({ iniciales, profesores, grupos: gruposIniciales }: any) {
  const [metricas, setMetricas] = useState<any[]>(iniciales || []);
  const [gruposDisponibles, setGruposDisponibles] = useState<any[]>(gruposIniciales || []);
  const [profesorSel, setProfesorSel] = useState("");
  const [grupoSel, setGrupoSel] = useState("");

  const manejarCambioProfesor = async (profId: string) => {
    setProfesorSel(profId);
    setGrupoSel("");
    
    const res = await filtrarMetricasAction(profId || undefined, undefined);
    if (res.success) {
      setMetricas(res.data);
      setGruposDisponibles(res.grupos);
    }
  };

  const manejarCambioGrupo = async (grpId: string) => {
    setGrupoSel(grpId);
    const res = await filtrarMetricasAction(profesorSel || undefined, grpId || undefined);
    if (res.success) {
      setMetricas(res.data);
    }
  };

  const totalAprobados = metricas.reduce((acc: number, item: any) => acc + (Number(item.aprobados) || 0), 0);
  const totalReprobados = metricas.reduce((acc: number, item: any) => acc + (Number(item.reprobados) || 0), 0);
  const totalEvaluados = totalAprobados + totalReprobados;

  const datosPie = [
    { name: "Aprobados", value: totalAprobados },
    { name: "Reprobados", value: totalReprobados },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">Panel de Analíticas por Grupo</h1>

      {/* filtros*/}
      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-lg shadow border border-gray-200">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por Profesor</label>
          <select
            className="border rounded p-2 text-sm w-56 text-black bg-white"
            value={profesorSel}
            onChange={(e) => manejarCambioProfesor(e.target.value)}
          >
            <option value="">Todos los profesores</option>
            {profesores?.map((p: any) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por Grupo</label>
          <select
            className="border rounded p-2 text-sm w-56 text-black bg-white"
            value={grupoSel}
            onChange={(e) => manejarCambioGrupo(e.target.value)}
          >
            <option value="">Todos los grupos</option>
            {gruposDisponibles?.map((g: any) => (
              <option key={g.id} value={g.id}>{g.nombre}</option>
            ))}
          </select>
        </div>
      </div>

      {/* graficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* promedio por grupo */}
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Promedio de Notas por Grupo</h2>
          <div className="w-full h-[300px]">
            {totalEvaluados > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metricas} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                  <XAxis dataKey="nombre_grupo" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="promedio_notas" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                Sin notas registradas para este filtro.
              </div>
            )}
          </div>
        </div>

        {/* aprobacion vd reprobacion*/}
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Tasa General Aprobación vs. Reprobación</h2>
          <div className="w-full h-[300px]">
            {totalEvaluados > 0 ? (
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
                      <Cell key={`cell-${index}`} fill={COLORES_PIE[index % COLORES_PIE.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                Sin datos de estudiantes registrados para este filtro.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}