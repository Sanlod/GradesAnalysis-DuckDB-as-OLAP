"use client";
import {BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line} from 'recharts';
import {useState} from 'react';
import { aplicarFiltros, getVarNotas, getPromXSede } from './action';

interface Carrera {
    id: number;
    name: string;
}

interface Filtros{
    carrera: number;
    fechaInicio: Date | null;
    fechaFin: Date | null;
}

export default function MostrarStats({ carreras }: { carreras: Carrera[] } ){
    const [varNotas, setVarNotas] = useState<{date: Date; promedioNota: number}[]>();
    const [promApSede, setPromApSede] = useState<{nombre: string; promedioNota: number, aprobacion: number, promedioAsistencia: number, promedioPerformance: number}[]>();
    const [porcentAp, setPorcentAp] = useState<number>(0);
    const [promNota, setPromNota] = useState<number>(0);
    const [cantEstudiantes, setCantEstudiantes] = useState<number>(0);
    const [promAsist, setPromAsist] = useState<number>(0);
    const [promPerf, setPromPerf] = useState<number>(0);
    const [seleccion, setSeleccion] = useState("");
    const [filtros, setFiltros] = useState<Filtros>(
        {
            carrera: -1,
            fechaInicio: null,
            fechaFin: null
        });

    const actualizaFiltros = <K extends keyof Filtros,>(campo: K, dato: Filtros[K]) => {
        setFiltros((prevCambios) => ({
            ...prevCambios,
            [campo]: dato

        }));
    };

    const filtrar = async () => {
        if (filtros.carrera === -1){
            alert("Debe escoger una carrera");
            return;
        }
        if((filtros.fechaInicio != null && filtros.fechaFin != null) || (filtros.fechaInicio === null && filtros.fechaFin === null ) ){
            const [resultado, varGrades, promXSede] = await Promise.all([
            aplicarFiltros(filtros),
            getVarNotas(filtros),
            getPromXSede(filtros),
        ]);
        setPromApSede(promXSede);
        setPorcentAp(resultado.resultado? resultado.resultado : 0);
        setPromNota(resultado.promedioNota? resultado.promedioNota : 0);
        setCantEstudiantes(resultado.cantEstudiantes? resultado.cantEstudiantes: 0);
        setPromAsist(resultado.promedioAsistencia? resultado.promedioAsistencia : 0);
        setPromPerf(resultado.promedioPerformance? resultado.promedioPerformance : 0);
        setVarNotas(varGrades);


        }else{alert("Seleccione ambas fechas o ninguna");}
        

    }

    return(
    <div className="w-full min-h-80 bg-black-800 p-4 rounded-lg mt-8 shadow">
        <label className="block text-sm text-black-400 mb-1">Seleccione carrera:</label>
            <select 
                value={seleccion}
                onChange={(e) => {
                    const value = e.target.value;
                    setSeleccion(value);
                    actualizaFiltros('carrera', Number(value));
                }}
                className="z-10 max-w-2xl text-black bg-white"
            ><option value="" disabled>Seleccione una carrera</option>
            {carreras.map((carrera) => (
                <option key={carrera.id} value={carrera.id}> {carrera.name}</option>
            ))}
             </select>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="min-w-0">
                    <label className="block text-sm text-black-400 mb-1">Fecha de inicio</label>
                        <input 
                            type="date" 
                            onChange={(e) => {
                                const valor = e.currentTarget.value;
                                let fecha: Date | null = null;

                                if (valor) {
                                    const [anio, mes, dia] = valor.split("-").map(Number);
                                    fecha = new Date(anio, mes - 1, dia);
                                }
                                actualizaFiltros("fechaInicio", fecha);
                            }}
                            className="w-24 p-2 rounded bg-gray-700 text-white border border-gray-600 focus:border-blue-500 outline-none"
                        />
                </div>
                <div className="min-w-0">
                    <label className="block text-sm text-black-400 mb-1">Fecha de fin</label>
                        <input 
                            type="date" 
                            onChange={(e) => {
                                const valor = e.currentTarget.value;
                                let fecha: Date | null = null;

                                if (valor) {
                                    const [anio, mes, dia] = valor.split("-").map(Number);
                                    fecha = new Date(anio, mes - 1, dia);
                                }
                                actualizaFiltros("fechaFin", fecha);
                            }}
                            className="w-24 p-2 rounded bg-gray-700 text-white border border-gray-600 focus:border-blue-500 outline-none"
                        />
                </div>
            </div>
            <button onClick={filtrar} className="mb-4 p-2 bg-green-600 text-white rounded">
                Filtrar
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <p className="text-gray mb-4 font-bold">% de aprobación: {Math.trunc( porcentAp)}</p>
                <p className="text-gray mb-4 font-bold">Nota promedio: {Math.trunc(promNota)}</p>
                <p className="text-gray mb-4 font-bold">Cantidad de estudiantes: {cantEstudiantes}</p>
                <p className="text-gray mb-4 font-bold">Asistencia promedio: {Math.trunc(promAsist)}</p>
                <p className="text-gray mb-4 font-bold">Performance promedio: {Math.trunc(promPerf)}</p>
            </div>
            <h3 className="text-gray mb-4 font-bold"> Variación de nota en tiempo: </h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={varNotas}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date"
                    tickFormatter={(value) => {
                        const fecha = new Date(value);
                        const semestre = fecha.getUTCMonth() < 6? 'Primer': 'Segundo';
                        return `${semestre} semestre ${fecha.getUTCFullYear()}`;
                    }} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line 
                        type="monotone" 
                        dataKey="promedioNota" 
                        stroke="#8884d8" 
                        strokeWidth={2} 
                        activeDot={{ r: 8 }} 
                    />
                </LineChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="min-w-0">
                    <h3 className="text-gray mb-4 font-bold"> Promedio de nota por carrera: </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={promApSede}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="nombre"/>
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Bar 
                                type="monotone" 
                                dataKey="promedioNota" 
                                stroke="#8884d8" 
                                fill="#4e62bb"
                                strokeWidth={2}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="min-w-0">
                    <h3 className="text-gray mb-4 font-bold"> Promedio de aprobación por carrera: </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={promApSede}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="nombre"/>
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Bar 
                                type="monotone" 
                                dataKey="aprobacion" 
                                stroke="#8884d8" 
                                fill="#4e62bb"
                                strokeWidth={2}
                            />
                        </BarChart>
                    </ResponsiveContainer>

                </div>
                <div className="min-w-0">
                    <h3 className="text-gray mb-4 font-bold"> Promedio de Performance por carrera: </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={promApSede}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="nombre"/>
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Bar 
                                type="monotone" 
                                dataKey="promedioPerformance" 
                                stroke="#8884d8" 
                                fill="#4e62bb"
                                strokeWidth={2}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="min-w-0">
                    <h3 className="text-gray mb-4 font-bold"> Promedio de asistencia por carrera: </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={promApSede}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="nombre"/>
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Bar 
                                type="monotone" 
                                dataKey="promedioAsistencia" 
                                stroke="#8884d8" 
                                fill="#4e62bb"
                                strokeWidth={2}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

    </div>
            );
}