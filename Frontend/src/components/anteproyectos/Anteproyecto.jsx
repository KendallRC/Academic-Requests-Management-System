import React, { useState } from 'react';
import './Anteproyecto.css';
import Tabla from '../tabla/Tabla';
import * as XLSX from 'xlsx'; // Importa la biblioteca xlsx para procesar archivos Excel
import { FaDownload } from "react-icons/fa";

const Anteproyecto = () => {
    const [data, setData] = useState([
        { carnet: '2022093947', nombre: 'Juan', apellidos: 'Pérez', nombreProyecto: 'Sistema de Gestión', estado: 'Esperando correcciones' },
        { carnet: '2023065689', nombre: 'María', apellidos: 'Gómez', nombreProyecto: 'Aplicación Móvil', estado: 'Completado' },
        { carnet: '2021445562', nombre: 'Carlos', apellidos: 'Rodríguez', nombreProyecto: 'Plataforma Web', estado: 'Esperando correcciones' },
        { carnet: '2020368548', nombre: 'Ana', apellidos: 'Jiménez', nombreProyecto: 'Sistema de Inventario', estado: 'Esperando correcciones' },
    ]);
    const [filteredData, setFilteredData] = useState(data); // Estado para los datos filtrados
    const [isDragging, setIsDragging] = useState(false); // Estado para manejar el oscurecimiento
    const [previewData, setPreviewData] = useState([]); // Estado para la vista previa del archivo

    const headers = ['Carnet', 'Nombre', 'Apellidos', 'Nombre del proyecto', 'Estado'];
    const withFilter = true;

    const handleFileUpload = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            setPreviewData(jsonData); // Actualiza los datos para la vista previa
        };
        reader.readAsArrayBuffer(file);
    };

    const handleFileInputChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            handleFileUpload(file);
        }
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false); // Desactiva el oscurecimiento
        const file = event.dataTransfer.files[0];
        if (file) {
            handleFileUpload(file);
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const handleDragEnter = (event) => {
        event.preventDefault();
        setIsDragging(true); // Activa el oscurecimiento
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        const relatedTarget = event.relatedTarget || event.toElement;
        if (!relatedTarget || !event.currentTarget.contains(relatedTarget)) {
            setIsDragging(false); // Desactiva el oscurecimiento si el mouse sale del área
        }
    };

    const handleSearchChange = (event) => {
        const searchValue = event.target.value.toLowerCase();
        const filtered = data.filter((row) =>
            row.carnet.toLowerCase().includes(searchValue) ||
            row.nombre.toLowerCase().includes(searchValue) ||
            row.apellidos.toLowerCase().includes(searchValue) ||
            row.nombreProyecto.toLowerCase().includes(searchValue) ||
            row.estado.toLowerCase().includes(searchValue)
        );
        setFilteredData(filtered);
    };

    const renderRow = (row) => (
        <tr>
            <td>{row.carnet}</td>
            <td>{row.nombre}</td>
            <td>{row.apellidos}</td>
            <td>{row.nombreProyecto}</td>
            <td
                className={`status-badge ${
                    row.estado === 'Completado' ? 'status-completed' : 
                    row.estado === 'En progreso' ? 'status-in-progress' : 
                    'status-pending'
                }`}
            >
                {row.estado}   
            </td>
        </tr>
    );

    return (
        <div
            className={`anteproyecto-container ${isDragging ? 'dragging' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
        >
            {isDragging && (
                <div className="drag-overlay">
                    <p>Suelte su archivo aquí</p>
                </div>
            )}
            <h1 className="anteproyecto-title">Estudiantes con proyecto de graduación</h1>
            <input
                type="text"
                placeholder="Buscar estudiante"
                className="anteproyecto-search-input"
                onChange={handleSearchChange} // Maneja el cambio en el input
            />
            <div className="anteproyecto-actions-container">
                <Tabla headers={headers} data={filteredData} renderRow={renderRow} withFilter={withFilter} selectable={false}/>
                <div className="anteproyecto-upload-section">
                    <label htmlFor="file-upload" className="anteproyecto-upload-button">
                        <FaDownload /> Seleccionar archivo
                        <input
                            id="file-upload"
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={handleFileInputChange}
                            style={{ display: 'none' }}
                        />
                    </label>
                    <p className="anteproyecto-upload-text">
                        Arrastre y suelte el archivo con los estudiantes que han presentado anteproyecto
                    </p>
                    <button className="anteproyecto-add-button">Agregar estudiante</button>
                </div>
            </div>
            {previewData.length > 0 && (
                <div className="preview-section">
                    <h2>Vista previa del archivo</h2>
                    <Tabla headers={Object.keys(previewData[0])} data={previewData} renderRow={(row) => (
                        <tr>
                            {Object.values(row).map((value, index) => (
                                <td key={index}>{value}</td>
                            ))}
                        </tr>
                    )} />
                </div>
            )}
        </div>
    );
};

export default Anteproyecto;