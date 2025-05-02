import React from 'react';
import './Anteproyecto.css';

const Anteproyecto = () => {
    return (
        <div className="anteproyecto-container">
            <h1 className="anteproyecto-title">Estudiantes con proyecto de graduación</h1>
            <div className="anteproyecto-search-container">
                <input
                    type="text"
                    placeholder="Buscar estudiante"
                    className="anteproyecto-search-input"
                />
                <button className="anteproyecto-add-student-button">Agregar estudiante</button>
                <div className="anteproyecto-upload-container">
                    <button className="anteproyecto-upload-button">
                        <i className="download-icon"></i> Cargar excel
                    </button>
                    <p className="anteproyecto-upload-text">
                        Arrastre y suelte el archivo con los estudiantes que han presentado anteproyecto
                    </p>
                </div>
            </div>
            <table className="anteproyecto-table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Apellidos</th>
                        <th>Nombre del proyecto</th>
                        <th>Estado</th>
                        <th>Carné</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Josue David</td>
                        <td>Echeverria Perez</td>
                        <td>Optimización de sistema de procesos</td>
                        <td className="status-approved">Aprobado</td>
                        <td>2022093947</td>
                    </tr>
                    <tr>
                        <td>Harlen</td>
                        <td>Quiros Esquivel</td>
                        <td>Wellpath</td>
                        <td className="status-pending">Esperando correcciones</td>
                        <td>2022044439</td>
                    </tr>
                </tbody>
            </table>
            <div className="anteproyecto-pagination">
                <button className="pagination-button active">1</button>
                <button className="pagination-button">2</button>
                <button className="pagination-button">3</button>
                <button className="pagination-button">4</button>
            </div>
        </div>
    );
};

export default Anteproyecto;