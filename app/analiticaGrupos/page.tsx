import { getMetricasGrupos, getAllGrupos } from "@/backend/analiticaGruposDao";
import AnaliticasCliente from "./cliente";
import { getAllProfesores } from "@/backend/profesoresDAO";
import { connection } from "next/server";

export const instant = false;

export default async function AnaliticasPage() {
await connection();
    
  const iniciales = await getMetricasGrupos();
  const profesores = await getAllProfesores();
  const grupos = await getAllGrupos();

  return (
    <AnaliticasCliente 
      iniciales={iniciales} 
      profesores={profesores} 
      grupos={grupos} 
    />
  );
}