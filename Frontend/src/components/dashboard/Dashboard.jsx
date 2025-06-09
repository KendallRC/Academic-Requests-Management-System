import React, { useEffect, useContext, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';
import { Pie, Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import { AuthContext } from '../../contexts/authcontext/Index';

const Dashboard = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [role, setRole] = useState(null);
    const { updateRole } = useContext(AuthContext);
    const [recepcionInclusiones, setRecepcionInclusiones] = useState ('');
    const [recepcionLevantamientos, setRecepcionLevantamientos] = useState ('');
    const [distribucionSolicitudes, setDistribucionSolicitudes] = useState({
        inclusiones: 0,
        levantamientos: 0,
    });
    const [totalSolicitudes, setTotalSolicitudes] = useState ('');
    const [porcentajeSolicitudes, setPorcentajeSolicitudes] = useState({
        pendientes: 100,
        revisadas: 0,
    });
    const [inclusionesPorCurso, setInclusionesPorCurso] = useState({
        labels: [],
        cantidades: [],
    });
    const [levantamientosPorCurso, setLevantamientosPorCurso] = useState({
        labels: [],
        cantidades: [],
    });
    const [totalAnteproyectos, setTotalAnteproyectos] = useState ('');
    const [porcentajeAnteproyectos, setPorcentajeAnteproyectos] = useState({
        pendientes: 100,
        revisados: 0,
    });

    const dataDistribucion = {
        labels: ['Inclusiones', 'Levantamientos'],
        datasets: [
            {
                data: [distribucionSolicitudes.inclusiones, distribucionSolicitudes.levantamientos],
                backgroundColor: ['#d9534f', '#337ab7'],
                hoverBackgroundColor: ['#c9302c', '#286090'],
            },
            ],
    };

    const dataPercentage = {
        labels: ['Pendientes', 'Revisadas'],
        datasets: [
            {
                data: [porcentajeSolicitudes.pendientes, porcentajeSolicitudes.revisadas],
                backgroundColor: ['#d9534f', '#337ab7'],
                hoverBackgroundColor: ['#c9302c', '#286090'],
            },
            ],
    };

    const dataBarrasInclusiones = {
        labels: inclusionesPorCurso.labels,
        datasets: [
        {
            label: 'Inclusiones por curso',
            data: inclusionesPorCurso.cantidades,
            backgroundColor: '#337ab7',
            hoverBackgroundColor:'#286090',
        },
        ],
    };

    const dataBarrasLevantamientos = {
        labels: levantamientosPorCurso.labels,
        datasets: [
        {
            label: 'Levantamientos por curso',
            data: levantamientosPorCurso.cantidades,
            backgroundColor: '#337ab7',
            hoverBackgroundColor:'#286090',
        },
        ],
    };

    const dataPercentageA = {
        labels: ['Pendientes', 'Revisados'],
        datasets: [
            {
                data: [porcentajeAnteproyectos.pendientes, porcentajeAnteproyectos.revisados],
                backgroundColor: ['#d9534f', '#337ab7'],
                hoverBackgroundColor: ['#c9302c', '#286090'],
            },
            ],
    };

    const opcionesBarras = {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                stepSize: 1,
                callback: function(value) {
                    return Number.isInteger(value) ? value : null;
                }
                }
            }
        }
    };

    const [isLoading, setIsLoading] = useState(true); 

    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
                setIsLoading (true);
                const userRole = await updateRole();
                setRole(userRole);

                let response;
                let result;
                if (userRole == 'Asistente'|| userRole == 'Administrador'){
                    response = await axios.get(`${API_URL}/estadisticas/asistente`, {
                        withCredentials: true
                    });

                    result = response.data;
                    setRecepcionInclusiones(result.dias_restantes_inclusiones);
                    setRecepcionLevantamientos(result.dias_restantes_levantamientos);
                    setDistribucionSolicitudes(result.distribucion);
                    setTotalSolicitudes(result.total_solicitudes);
                    setPorcentajeSolicitudes({
                        pendientes: result.porcentaje_pendientes,
                        revisadas: result.porcentaje_revisadas
                    });

                    const inclusiones = result.inclusiones_por_curso || [];
                    const levantamientos = result.levantamientos_por_curso || [];

                    setInclusionesPorCurso({
                        labels: inclusiones.map(item => item.curso),
                        cantidades: inclusiones.map(item => item.cantidad),
                    });

                    setLevantamientosPorCurso({
                        labels: levantamientos.map(item => item.curso),
                        cantidades: levantamientos.map(item => item.cantidad),
                    });

                } else {
                    response = await axios.get(`${API_URL}/estadisticas/profesor`, {
                        withCredentials: true
                    });
                    result = response.data;
                    setTotalAnteproyectos(result.total_anteproyectos);
                    setPorcentajeAnteproyectos({
                        pendientes: result.porcentaje_pendientes,
                        revisados: result.porcentaje_revisados
                    });
                }
                setIsLoading (false);
            } catch (error) {
                console.error("Error al cargar las solicitudes:", error);
            }
        };

        fetchSolicitudes();
    }, []);

    if (isLoading) {
        return (
            <div className="dashboard-container">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    if (role == 'Asistente' || role == 'Administrador') {
        return (
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <div className="dashboard-info">
                        <h3>Periodo recepción de inclusiones termina en:</h3>
                        <p className="dashboard-number">{recepcionInclusiones} días</p>
                    </div>
                    <div className="dashboard-info">
                        <h3>Periodo recepción de levantamientos termina en:</h3>
                        <p className="dashboard-number">{recepcionLevantamientos} días</p>
                    </div>
                    <div className="dashboard-info">
                        <h3>Total de solicitudes recibidas:</h3>
                        <p className="dashboard-number">{totalSolicitudes}</p>
                    </div>
                </div>
                <div className="dashboard-charts">
                    <div className="dashboard-chart">
                        <h3>Distribución de solicitudes</h3>
                        <Pie className="chart-canvas" data={dataDistribucion} />
                    </div>
                    <div className="dashboard-chart">
                        <h3>Porcentaje de solicitudes revisadas</h3>
                        <Pie className="chart-canvas" data={dataPercentage} />
                    </div>
                </div>
                <div className="dashboard-charts">
                    <div className="dashboard-chart">
                        <h3>Solicitudes de inclusiones por curso</h3>
                        <Bar className="chart-canvas" options={opcionesBarras} data={dataBarrasInclusiones} />
                    </div>
                    <div className="dashboard-chart">
                        <h3>Solicitudes de levantamientos por curso</h3>
                        <Bar className="chart-canvas" options={opcionesBarras} data={dataBarrasLevantamientos} />
                    </div>
                </div>
            </div>
        );
    } else {
        return (
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <div className="dashboard-info">
                        <h3>Total de anteproyectos recibidos:</h3>
                        <p className="dashboard-number">{totalAnteproyectos}</p>
                    </div>
                </div>
                <div className="dashboard-charts">
                    <div className="dashboard-chart">
                        <h3>Porcentaje de anteproyectos revisados</h3>
                        <Pie className="chart-canvas" data={dataPercentageA} />
                    </div>
                </div>
            </div>
        );
    }
};

export default Dashboard;