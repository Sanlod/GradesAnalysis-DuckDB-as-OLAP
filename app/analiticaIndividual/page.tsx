import { getAllEstudiantes, getMetricasEstudiante } from "@/backend/analiticaIndividualDao";
import { connection } from "next/server";
import AnaliticaEstudianteCliente from "./cliente";

export const instant = false;

export default async function AnaliticaEstudiantePage() {
  await connection();

  const estudiantes = await getAllEstudiantes();
  const estudianteInicial = estudiantes.length > 0 
    ? await getMetricasEstudiante(estudiantes[0].id) 
    : null;

  return (
    <AnaliticaEstudianteCliente 
      estudiantes={estudiantes} 
      inicial={estudianteInicial} 
    />
  );
}