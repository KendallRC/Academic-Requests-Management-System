import React, { useEffect, useRef, useContext, useState } from 'react';
import axios from 'axios';
import './dashboard.css';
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


    const dataRequirements = {
        labels: ['Pendientes de levantamiento', 'Aprobadas', 'NA'],
        datasets: [
            {
                data: [20.7, 40.7, 33.3],
                backgroundColor: ['#f0ad4e', '#337ab7', '#5bc0de'],
                hoverBackgroundColor: ['#ec971f', '#286090', '#31b0d5'],
            },
        ],
    };

    // Referencias a los gráficos
    const chartRefs = {
        chartReviewed: useRef(null),
        chartRequirements: useRef(null),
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

    // Redibujar los gráficos cuando la ventana cambie de tamaño
    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
                const userRole = await updateRole();
                setRole(userRole);

                let response;
                let result;
                if (userRole == 'Asistente' || userRole == 'Administrador'){
                    response = await axios.get(`${API_URL}/estadisticas/asistente`);
                    result = response.data;
                    setRecepcionInclusiones(result.dias_restantes_inclusiones);
                    setRecepcionLevantamientos(result.dias_restantes_levantamientos);
                    setDistribucionSolicitudes(result.distribucion);
                    setTotalSolicitudes(result.total_solicitudes);
                    setPorcentajeSolicitudes(prev => ({
                        ...prev,
                        pendientess: result.porcentaje_pendientes
                    }));
                    setPorcentajeSolicitudes(prev => ({
                        ...prev,
                        revisadas: result.porcentaje_revisadas
                    }));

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
                    response = await axios.get(`${API_URL}/estadisticas/profesora`);
                    result = response.data;
                }
                console.log(result);
            } catch (error) {
                console.error("Error al cargar las solicitudes:", error);
            }
        };

        fetchSolicitudes();
    }, []);

    if (!role) {
        return <div className="dashboard-loading">Cargando dashboard...</div>;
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
                        <h3>Periodo recepción de anteproyectos termina en:</h3>
                        <p className="dashboard-number">10 días</p>
                    </div>
                    <div className="dashboard-info">
                        <h3>Anteproyectos recibidos:</h3>
                        <p className="dashboard-number">15</p>
                    </div>
                </div>
                <div className="dashboard-charts">
                    {dataDistribucion && (
                        <div className="dashboard-chart">
                            <h3>Porcentaje de anteproyectos revisados</h3>
                            <Pie className="chart-canvas" data={dataDistribucion} />
                        </div>
                    )}
                    <div className="dashboard-chart">
                        <h3>Anteproyectos que requieren de algún levantamiento de requisitos</h3>
                        <Pie ref={chartRefs.chartRequirements} className="chart-canvas" data={dataRequirements} />
                    </div>
                </div>
            </div>
        );
    }
};

export default Dashboard;