"use server";

import { getMetricasGrupos, getAllGrupos } from "@/backend/analiticaGruposDao";

export async function filtrarMetricasAction(tutorId?: string, grupoId?: string) {
  try {
    const data = await getMetricasGrupos(
      tutorId ? Number(tutorId) : undefined,
      grupoId ? Number(grupoId) : undefined
    );
    const gruposFiltrados = await getAllGrupos(tutorId ? Number(tutorId) : undefined);
    
    return { success: true, data, grupos: gruposFiltrados };
  } catch (error) {
    console.error("Error al filtrar métricas:", error);
    return { success: false, data: [], grupos: [] };
  }
}