import React, { useEffect, useRef } from 'react';
import './dashboard.css';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';

const Dashboard = () => {
    const dataReviewed = {
        labels: ['Pendientes', 'Revisados'],
        datasets: [
            {
                data: [40, 60],
                backgroundColor: ['#d9534f', '#337ab7'],
                hoverBackgroundColor: ['#c9302c', '#286090'],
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

    // Redibujar los gráficos cuando la ventana cambie de tamaño
    useEffect(() => {
        const handleResize = () => {
            if (chartRefs.chartReviewed.current) {
                chartRefs.chartReviewed.current.chartInstance.resize();
            }
            if (chartRefs.chartRequirements.current) {
                chartRefs.chartRequirements.current.chartInstance.resize();
            }
        };

        // Evento de resize
        window.addEventListener('resize', handleResize);

        // Limpiar el evento al desmontar el componente
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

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
                <div className="dashboard-chart">
                    <h3>Porcentaje de anteproyectos revisados</h3>
                    <Pie ref={chartRefs.chartReviewed} className="chart-canvas" data={dataReviewed} />
                </div>
                <div className="dashboard-chart">
                    <h3>Anteproyectos que requieren de algún levantamiento de requisitos</h3>
                    <Pie ref={chartRefs.chartRequirements} className="chart-canvas" data={dataRequirements} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;