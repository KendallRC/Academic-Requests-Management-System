import React, { useState } from 'react';
import './Anteproyecto.css';
import Tabla from '../tabla/Tabla';
import * as XLSX from 'xlsx';
import { FaDownload } from "react-icons/fa";
import { SlArrowDown } from "react-icons/sl";

const Anteproyecto = () => {
    const [data, setData] = useState([
        { carnet: '2022093947', nombre: 'JUAN', apellidos: 'PÉREZ', nombreProyecto: 'Sistema de Gestión', estado: 'Esperando correcciones' },
        { carnet: '2023065689', nombre: 'MARÍA', apellidos: 'GÓMEZ', nombreProyecto: 'Aplicación Móvil', estado: 'Completado' },
        { carnet: '2021445562', nombre: 'CARLOS', apellidos: 'RODRÍGUEZ', nombreProyecto: 'Plataforma Web', estado: 'Esperando correcciones' },
        { carnet: '2020368548', nombre: 'ANA', apellidos: 'JIMÉNEZ', nombreProyecto: 'Sistema de Inventario', estado: 'Esperando correcciones' },
    ]);
    const [filteredData, setFilteredData] = useState(data);
    const [isDragging, setIsDragging] = useState(false);
    const [previewData, setPreviewData] = useState([]);
    const [showOverlay, setShowOverlay] = useState(false);
    const [availableStudents, setAvailableStudents] = useState([
        { carnet: '2024001234', nombre: 'LUIS', apellidos: 'RAMÍREZ' },
        { carnet: '2024005678', nombre: 'SOFÍA', apellidos: 'MARTÍNEZ' },
        { carnet: '2024009101', nombre: 'PEDRO', apellidos: 'GONZÁLEZ' },
    ]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [newProject, setNewProject] = useState('');
    const [newStatus, setNewStatus] = useState('');
    const [sortConfig, setSortConfig] = useState(null); 

    const headers = ['Carnet', 'Nombre', 'Apellidos', 'Nombre del proyecto', 'Estado'];

    const handleAddStudent = () => setShowOverlay(true);

    const handleConfirmAddStudent = () => {
        if (selectedStudent && newProject && newStatus) {
            const newStudent = {
                ...selectedStudent,
                nombreProyecto: newProject,
                estado: newStatus,
            };
            setData((prevData) => [...prevData, newStudent]);
            setFilteredData((prevData) => [...prevData, newStudent]);
            setShowOverlay(false);
            setSelectedStudent(null);
            setNewProject('');
            setNewStatus('');
        }
    };

    const handleCancelAddStudent = () => {
        setShowOverlay(false);
        setSelectedStudent(null);
        setNewProject('');
        setNewStatus('');
    };

    const handleSelectStudent = (student) => {
        setSelectedStudent(student);
    };

    const handleDeselectStudent = () => {
        setSelectedStudent(null);
        setNewProject('');
        setNewStatus('');
    };

    const handleStudentRowClick = (student) => {
        if (selectedStudent) {
            handleDeselectStudent();
        } else {
            handleSelectStudent(student);
        }
    };

    const renderAvailableStudentsRow = (student) => (
        <tr key={student.carnet} onClick={() => handleStudentRowClick(student)}>
            <td>{student.carnet}</td>
            <td>{student.nombre}</td>
            <td>{student.apellidos}</td>
        </tr>
    );


    const handleFileUpload = (file) => {
        setPreviewData([]); // Reset previewData before processing the new file
        const reader = new FileReader();
        reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            setPreviewData(jsonData);
        };
        reader.readAsArrayBuffer(file);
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

    const requestSort = (headerDisplayOrKey) => {
        const dataAccessKey = (typeof headerDisplayOrKey === 'object' && headerDisplayOrKey.key)
            ? headerDisplayOrKey.key
            : String(headerDisplayOrKey).toLowerCase();

        let direction = 'ascending';
        if (sortConfig && sortConfig.key === dataAccessKey && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key: dataAccessKey, direction });
    };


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
                onChange={(e) => {
                    const searchValue = e.target.value.toLowerCase();
                    setFilteredData(data.filter((row) =>
                        row.carnet.toString().toLowerCase().includes(searchValue) ||
                        row.nombre.toLowerCase().includes(searchValue) ||
                        row.apellidos.toLowerCase().includes(searchValue) ||
                        row.nombreProyecto.toLowerCase().includes(searchValue) ||
                        row.estado.toLowerCase().includes(searchValue)
                    ));
                }}
            />
            <div className="anteproyecto-actions-container">
                <Tabla 
                    headers={headers} 
                    data={filteredData} 
                    renderRow={renderRow}
                    setData={setFilteredData}
                    sortConfig={sortConfig}
                    onRequestSort={requestSort}
                    withFilter={true}
                />
                <div className="anteproyecto-upload-section">
                    <label htmlFor="file-upload" className="anteproyecto-upload-button">
                        <FaDownload /> Seleccionar archivo
                        <input
                            id="file-upload"
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    handleFileUpload(file);
                                    e.target.value = ''; // Reset the file input value
                                }
                            }}
                            style={{ display: 'none' }}
                        />
                    </label>
                    <p className="anteproyecto-upload-text">Arrastre y suelte el archivo con los estudiantes que han presentado anteproyecto</p>
                    <button className="anteproyecto-add-button" onClick={handleAddStudent}>Agregar estudiante</button>
                </div>
            </div>
            {showOverlay && (
                <div className="overlay">
                    <div className="overlay-content">
                        <label>Seleccione estudiante</label>
                        {selectedStudent ? (
                            <>
                                <Tabla
                                    headers={['Carnet', 'Nombre', 'Apellidos']}
                                    data={[{ carnet: selectedStudent.carnet, nombre: selectedStudent.nombre, apellidos: selectedStudent.apellidos }]}
                                    renderRow={renderAvailableStudentsRow}
                                />
                                <input
                                    type="text"
                                    placeholder="Nombre del proyecto"
                                    value={newProject}
                                    onChange={(e) => setNewProject(e.target.value)}
                                />
                                <select
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    className="status-select"
                                >
                                    <option value="">Seleccione un estado</option>
                                    <option value="Completado">Completado</option>
                                    <option value="Rechazado">Rechazado</option>
                                    <option value="Esperando correcciones">Esperando correcciones</option>
                                </select>
                                <div className="overlay-buttons">
                                    <button className="cancel-button" onClick={handleCancelAddStudent}  >Cancelar</button>
                                    <button className="confirm-button" onClick={handleConfirmAddStudent} disabled={ ((newProject != '') && (newStatus != '')) ? false: true  } >Agregar</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Tabla
                                    headers={['Carnet', 'Nombre', 'Apellidos']}
                                    data={availableStudents}
                                    renderRow={renderAvailableStudentsRow}
                                />
                                <div className="overlay-buttons">
                                    <button className="cancel-button" onClick={handleCancelAddStudent}  >Cancelar</button>
                                    <button className="confirm-button" onClick={handleConfirmAddStudent} disabled={ ((newProject != '') && (newStatus != '')) ? false: true  } >Agregar</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
            {previewData.length > 0 && (
                <div className="preview-section overlay">
                        <div className="preview-section overlay-content">
                            
                            <h2>Vista previa del archivo</h2>
                            <Tabla
                                headers={Object.keys(previewData[0])}
                                data={previewData}
                                renderRow={(row) => (
                                    <tr>
                                        {Object.values(row).map((value, index) => (
                                            <td key={index}>{value}</td>
                                        ))}
                                    </tr>
                                )}
                            />
                            <div className="overlay-buttons">
                                <button className="cancel-button" onClick={() => setPreviewData([])}>Cancelar</button>
                                <button
                                    className="confirm-button"
                                    onClick={() => {
                                        const transformedData = previewData.map((item) => ({
                                            carnet: item.Carnet,
                                            nombre: item.Nombre.trim(),
                                            apellidos: item.Apellidos.trim(),
                                            nombreProyecto: item["Nombre del proyecto"].trim(),
                                            estado: item.Estado.trim(),
                                        }));

                                        setData((prevData) => [...prevData, ...transformedData]);
                                        setFilteredData((prevData) => [...prevData, ...transformedData]);
                                        setPreviewData([]);
                                    }}
                                >
                                    Agregar
                                </button>
                            </div>
                        </div>
                </div>
            )}
        </div>
    );
};

export default Anteproyecto;