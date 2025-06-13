import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Anteproyecto.css';
import Tabla from '../tabla/Tabla';
import ModalMessage from '../../pages/ModalMessage';
import { FaDownload } from "react-icons/fa";

const Anteproyecto = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [isDragging, setIsDragging] = useState(false);
    const [previewData, setPreviewData] = useState([]);
    const [showOverlay, setShowOverlay] = useState(false);
    const [carne, setCarne] = useState('');
    const [empresa, setEmpresa] = useState('');
    const [contextoProyecto, setContextoProyecto] = useState('');
    const [estado, setEstado] = useState('');
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]); // Initialize as empty, useEffect will populate
    const [isLoading, setIsLoading] = useState(true); 
    const [isLoadingAnteproyecto, setIsLoadingAnteproyecto] = useState(false); 

    const [searchTerm, setSearchTerm] = useState(''); // Added state for search term

    const [sortConfig, setSortConfig] = useState(null); 
    const [isEditMode, setIsEditMode] = useState(false); // Add this state to track edit mode
    const [editingStudent, setEditingStudent] = useState(null); // Track which student is being edited

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const fetchSolicitudes = async () => {
        setIsLoading(true); // Set loading to true before fetching
        try {
            const response = await axios.get(`${API_URL}/anteproyectos/get_all`, {
                withCredentials: true,
            });
            const result = response.data;

            console.log(result)
            const solicitudesFormateadas = result.map(s => ({
                carne: s.carne,
                empresa: s.empresa,
                contextoProyecto: s.contexto,
                estado: s.estado,
            }));

            setData(solicitudesFormateadas);
            setFilteredData(solicitudesFormateadas)

        } catch (error) {
            console.error("Error al cargar las solicitudes:", error);
            setData([]); // Clear data on error
            setFilteredData([]);
            setModalTipo (1);
            setModalMensaje("Error al cargar los anteproyectos:", error);
        } finally {
            setIsLoading(false); // Set loading to false after fetching or error
        }
    };

    useEffect(() => {
        fetchSolicitudes();
        }, [API_URL]); 

    // useEffect to update filteredData when data or searchTerm changes
    useEffect(() => {
        const lowercasedSearchTerm = searchTerm.toLowerCase();
        if (!lowercasedSearchTerm) {
            setFilteredData(data);
        } else {
            setFilteredData(
                data.filter((row) =>
                    row.carne.toString().toLowerCase().includes(lowercasedSearchTerm) ||
                    (row.empresa && row.empresa.toLowerCase().includes(lowercasedSearchTerm)) ||
                    (row.contextoProyecto && row.contextoProyecto.toLowerCase().includes(lowercasedSearchTerm)) ||
                    (row.estado && row.estado.toLowerCase().includes(lowercasedSearchTerm))
                )
            );
        }
    }, [data, searchTerm]);

    const headers = ['Carné', 'Empresa', 'Contexto del proyecto', 'Estado'];

    const handleAddStudent = () => setShowOverlay(true);

    const handleFileUpload = async (file) => {
        try {
            const formData = new FormData();
            formData.append('archivo', file); 
            setIsLoadingAnteproyecto (true);

            await axios.post(`${API_URL}/anteproyectos/anteproyectos_excel`, formData, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            setModalTipo(1);
            setModalMensaje('Archivo subido correctamente.');

        } catch (error) {
            console.error("Error al enviar archivo:", error);
            setModalMensaje(`Ocurrió un error cargando los datos, por favor intente de nuevo. Verifique que el archivo contenga las columnas: Carnet, Empresa, Actividad de empresa, y Estado del proyecto.`);
        } finally{
            setIsLoadingAnteproyecto (false);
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

    const handleEditMode = (row) => {
        setIsEditMode(true);
        setEditingStudent(row);
        
        setCarne(row.carne || '');
        setEmpresa(row.empresa || '');
        setContextoProyecto(row.contextoProyecto || '');
        setEstado(row.estado || '');
        
        setShowOverlay(true);
    };

    const handleCloseOverlay = () => {
        setShowOverlay(false);
        setIsEditMode(false);
        setEditingStudent(null);
        
        setCarne('');
        setEmpresa('');
        setContextoProyecto('');
        setEstado('');
    };

    const handleSaveStudent = async () => {
        // Validation
        if (!carne || !empresa || !contextoProyecto) {
            alert('Por favor, complete todos los campos obligatorios.');
            return;
        }
        const studentDataPayload = { // Use a different name to avoid confusion with 'data' state
            carne,
            empresa,
            contextoProyecto,
            estado
        };

        try {
            setIsLoadingAnteproyecto (true);
            await axios.post(`${API_URL}/anteproyectos/agregar_anteproyecto`, {
                carne: carne,
                empresa: empresa,
                contexto: contextoProyecto,
                estado: estado
            },{
                withCredentials: true
            });
            setModalTipo (1);
            setModalMensaje ("Anteproyecto agregado exitosamente.");
        } catch (err) {
            const mensaje = err.response?.data?.message || 'Error al guardar el anteproyecto.';
            console.log(mensaje);
            setModalTipo (1);
            setModalMensaje (mensaje);
        } finally {
            setIsLoadingAnteproyecto (false);
        }

        let newDataArray;
        if (isEditMode && editingStudent) {
            // Update existing student
            newDataArray = data.map(student => 
                student.carne === editingStudent.carne ? studentDataPayload : student
            );
            console.log('Estudiante actualizado:', studentDataPayload);
        } else {
            // Add new student
            newDataArray = [...data, studentDataPayload];
            console.log('Nuevo estudiante agregado:', studentDataPayload);
        }
        setData(newDataArray); // Only update data state, useEffect will handle filteredData

        handleCloseOverlay();
    };

    const renderRow = (row) => (
        <tr onDoubleClick={() => handleEditMode(row)} key={row.carne}>
            <td>{row.carne}</td>
            <td>{row.empresa}</td>
            <td>{row.contextoProyecto}</td>
            <td
                className={`status-badge ${
                    row.estado === 'Aprobado' ? 'approved' : 
                    row.estado === 'Esperando Correcciones' ? 'pending' : 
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
            {isLoadingAnteproyecto && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                    isLoading={isLoading} // Pass isLoading prop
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
                    <button className="anteproyecto-add-button" onClick={handleAddStudent}>Agregar anteproyecto</button>
                </div>
            </div>
            {showOverlay && (
                <div className="overlay">
                    <div className="overlay-content">
                        <h3>{isEditMode ? 'Editar anteproyecto de estudiante' : 'Agregar anteproyecto de estudiante'}</h3>
                        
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
                            <label htmlFor="empresa">Empresa:</label>
                            <input
                                type="text"
                                id="empresa"
                                value={empresa}
                                onChange={(e) => setEmpresa(e.target.value)}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="contextoProyecto">Contexto del Proyecto:</label>
                            <input
                                type="text"
                                id="contextoProyecto"
                                value={contextoProyecto}
                                onChange={(e) => setContextoProyecto(e.target.value)}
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
                                <option value="Aprobado">Aprobado</option>
                                <option value="Esperando Correcciones">Esperando correcciones</option>
                                <option value="Rechazado">Rechazado</option>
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
                                            carne: item.Carne, // Assuming 'Carne' is the exact key from XLSX
                                            empresa: item.Empresa ? item.Empresa.trim() : '',
                                            contextoProyecto: item["Contexto del proyecto"] ? item["Contexto del proyecto"].trim() : '',
                                            estado: item.Estado ? item.Estado.trim() : '',
                                        }));

                                        // Update only the main 'data' state
                                        setData((prevData) => [...prevData, ...transformedData]);
                                        // setFilteredData((prevData) => [...prevData, ...transformedData]); // Remove this line
                                        setPreviewData([]);
                                    }}
                                >
                                    Agregar
                                </button>
                            </div>
                        </div>
                </div>
            )}
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    setModalMensaje('');
                    fetchSolicitudes();
                }}
            />
        </div>
    );
};

export default Anteproyecto;