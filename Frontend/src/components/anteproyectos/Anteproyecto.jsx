import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Anteproyecto.css';
import Tabla from '../tabla/Tabla';
import * as XLSX from 'xlsx';
import { FaDownload } from "react-icons/fa";
import { SlArrowDown } from "react-icons/sl";

const Anteproyecto = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [isDragging, setIsDragging] = useState(false);
    const [previewData, setPreviewData] = useState([]);
    const [showOverlay, setShowOverlay] = useState(false);
    const [carne, setCarne] = useState('');
    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [nombreProyecto, setNombreProyecto] = useState('');
    const [estado, setEstado] = useState('');
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState(data);

    const [selectedStudent, setSelectedStudent] = useState(null);
    const [newProject, setNewProject] = useState('');
    const [newStatus, setNewStatus] = useState('');
    const [sortConfig, setSortConfig] = useState(null); 
    const [isEditMode, setIsEditMode] = useState(false); // Add this state to track edit mode
    const [editingStudent, setEditingStudent] = useState(null); // Track which student is being edited

    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
            const response = await axios.get(`${API_URL}/anteproyectos/get_all`, {
                withCredentials: true,
            });
            const result = response.data;
            
            console.log(result)
            const solicitudesFormateadas = result.map(s => ({
                nombre: s.nombre,
                apellidos: s.apellido,
                carne: s.carne,
                nombreProyecto: s.contexto,
                estado: s.estado,
            }));

            setData(solicitudesFormateadas);
            setFilteredData(solicitudesFormateadas)
          
            } catch (error) {
            console.error("Error al cargar las solicitudes:", error);
            }
        };

        fetchSolicitudes();
        }, []);

    const headers = ['Carné', 'Nombre', 'Apellidos', 'Nombre del proyecto', 'Estado'];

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
        <tr key={student.carne} onClick={() => handleStudentRowClick(student)}>
            <td>{student.carne}</td>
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

    const handleEditMode = (row) => {
        setIsEditMode(true);
        setEditingStudent(row);
        
        setCarne(row.carne || '');
        setNombre(row.nombre || '');
        setApellidos(row.apellidos || '');
        setNombreProyecto(row.nombreProyecto || '');
        setEstado(row.estado || '');
        
        setShowOverlay(true);
    };

    const handleCloseOverlay = () => {
        setShowOverlay(false);
        setIsEditMode(false);
        setEditingStudent(null);
        
        setCarne('');
        setNombre('');
        setApellidos('');
        setNombreProyecto('');
        setEstado('');
    };

    const handleSaveStudent = () => {
        // Validation
        if (!carne || !nombre || !apellidos || !nombreProyecto) {
            alert('Por favor, complete todos los campos obligatorios.');
            return;
        }

        const studentData = {
            carne,
            nombre,
            apellidos,
            nombreProyecto,
            estado
        };

        if (isEditMode && editingStudent) {
            // Update existing student
            const updatedData = data.map(student => 
                student.carne === editingStudent.carne ? studentData : student
            );
            setData(updatedData);
            console.log('Estudiante actualizado:', studentData);
        } else {
            // Add new student (existing functionality)
            setData([...data, studentData]);
            console.log('Nuevo estudiante agregado:', studentData);
        }

        handleCloseOverlay();
    };

    const renderRow = (row) => (
        <tr onDoubleClick={() => handleEditMode(row)} key={row.carne}>
            <td>{row.carne}</td>
            <td>{row.nombre}</td>
            <td>{row.apellidos}</td>
            <td>{row.nombreProyecto}</td>
            <td
                className={`status-badge ${
                    row.estado === 'Aprobado' ? 'approved' : 
                    row.estado === 'Pendiente' ? 'pending' : 
                    'rejected'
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
                        row.carne.toString().toLowerCase().includes(searchValue) ||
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
                        <h3>{isEditMode ? 'Editar Estudiante' : 'Agregar Estudiante'}</h3>
                        
                        {/* Form fields - these should already exist in your component */}
                        <div className="form-group">
                            <label htmlFor="carne">Carne:</label>
                            <input
                                type="text"
                                id="carne"
                                value={carne}
                                onChange={(e) => setCarne(e.target.value)}
                                disabled={isEditMode} // Disable carnet editing in edit mode
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="nombre">Nombre:</label>
                            <input
                                type="text"
                                id="nombre"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="apellidos">Apellidos:</label>
                            <input
                                type="text"
                                id="apellidos"
                                value={apellidos}
                                onChange={(e) => setApellidos(e.target.value)}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="nombreProyecto">Nombre del Proyecto:</label>
                            <input
                                type="text"
                                id="nombreProyecto"
                                value={nombreProyecto}
                                onChange={(e) => setNombreProyecto(e.target.value)}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="estado">Estado:</label>
                            <select
                                id="estado"
                                value={estado}
                                onChange={(e) => setEstado(e.target.value)}
                            >
                                <option value="" disabled>Seleccione un estado</option>
                                <option value="Completado">Completado</option>
                                <option value="Esperando correcciones">Esperando correcciones</option>
                                <option value="En revisión">En revisión</option>
                            </select>
                        </div>
                        
                        <div className="overlay-buttons">
                            <button className="btn-rechazar" onClick={handleCloseOverlay}>
                                Cancelar
                            </button>
                            <button className="btn-aceptar" onClick={handleSaveStudent}>
                                {isEditMode ? 'Guardar' : 'Agregar'}
                            </button>
                        </div>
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
                                            carne: item.Carne,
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