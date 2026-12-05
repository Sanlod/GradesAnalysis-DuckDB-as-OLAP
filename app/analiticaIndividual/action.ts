"use server";

import { getMetricasEstudiante } from "@/backend/analiticaIndividualDao";

export async function obtenerMetricasEstudianteAction(studentId: string) {
  try {
    if (!studentId) return { success: false, data: null };
    const data = await getMetricasEstudiante(Number(studentId));
    return { success: true, data };
  } catch (error) {
    console.error("Error al obtener métricas del estudiante:", error);
    return { success: false, data: null };
  }
}