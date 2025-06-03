import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import './CrearLevantamientoForm.css'; // Ensure this CSS file exists

const CrearLevantamientoForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id: paramId } = useParams(); // Get ID from URL for edit mode

    const solicitudToEdit = location.state?.solicitudToEdit;
    const isEditMode = !!solicitudToEdit;

    const [cursoMatricular, setCursoMatricular] = useState('');
    const [requisitoLevantar, setRequisitoLevantar] = useState('');
    const [comentario, setComentario] = useState(''); // Added for levantamiento
    const [historialFile, setHistorialFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const [anho, setAnho] = useState(new Date().getFullYear().toString());
    const [periodo, setPeriodo] = useState(''); // e.g., "1", "2", "V"

    // Dummy data - replace with actual data fetching
    const cursosDisponibles = [ /* ... your curso data ... */ ];
    const requisitosDisponibles = [ /* ... your requisito data ... */ ];

    useEffect(() => {
        if (isEditMode && solicitudToEdit) {
            setCursoMatricular(solicitudToEdit.curso || ''); // 'curso' is used for 'cursoMatricular' here
            setRequisitoLevantar(solicitudToEdit.requisitoLevantar || '');
            setComentario(solicitudToEdit.comentario || '');
            // Note: File cannot be pre-filled for security reasons. User must re-select.
            setFileName(solicitudToEdit.nombreArchivoHistorial || 'Archivo cargado previamente');
        }
    }, [isEditMode, solicitudToEdit]);

    const handleFileChange = (event) => {
        // ... same as before ...
        const file = event.target.files[0];
        if (file && file.type === "application/pdf") {
            setHistorialFile(file);
            setFileName(file.name);
        } else {
            setHistorialFile(null);
            setFileName('');
            alert("Por favor, cargue un archivo PDF.");
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!cursoMatricular || !requisitoLevantar || (!isEditMode && !historialFile) ) {
            alert("Por favor, complete todos los campos obligatorios. El PDF es obligatorio al crear.");
            return;
        }

        const commonData = {
            tipo: "Levantamiento",
            curso: cursoMatricular, // 'curso' in HistorialEstudiante data
            requisitoLevantar,
            comentario,
            // In a real app, handle file upload and store file info (e.g., URL or ID)
            nombreArchivoHistorial: fileName, // Placeholder for file info
        };

        if (isEditMode) {
            const updatedSolicitud = {
                ...solicitudToEdit, // Preserve other fields like estado, fecha
                ...commonData,
                id: solicitudToEdit.id, // Ensure ID is preserved
                fecha: solicitudToEdit.fecha // Preserve original date or update if needed
            };
            console.log("Updating Solicitud:", updatedSolicitud);
            navigate('/historialEstudiante', { state: { updatedSolicitud } });
        } else {
            const newSolicitud = {
                ...commonData,
                id: Date.now(), // Simple ID generation
                estado: 'Pendiente',
                fecha: new Date().toLocaleDateString('es-ES'), // Or your preferred date format
            };
            console.log("Creating Solicitud:", newSolicitud);
            navigate('/historialEstudiante', { state: { newSolicitud } });
        }
    };

    const handleCancel = () => {
        navigate('/historialEstudiante');
    };

    return (
        <div className="crear-levantamiento-container">
            <div className="crear-levantamiento-header">
                <button onClick={handleCancel} className="back-button"> {/* Changed to handleCancel */}
                    <FaArrowLeft />
                </button>
                <h1>{isEditMode ? 'Modificar' : 'Crear'} solicitud de levantamiento de requisitos</h1>
            </div>

            <form onSubmit={handleSubmit} className="crear-levantamiento-form">
                {/* ... form groups for cursoMatricular, requisitoLevantar ... */}
                 <div className="form-group">
                    <label htmlFor="cursoMatricular">Seleccione el curso a matricular</label>
                    <select 
                        id="cursoMatricular" 
                        value={cursoMatricular} 
                        onChange={(e) => setCursoMatricular(e.target.value)} 
                        disabled={isEditMode} // Disable if editing
                        required
                    >
                        <option value="" disabled>Curso a matricular</option>
                        {/* Populate with cursosDisponibles */}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="requisitoLevantar">Seleccione el requisito a levantar</label>
                    <select id="requisitoLevantar" value={requisitoLevantar} onChange={(e) => setRequisitoLevantar(e.target.value)} required>
                        <option value="" disabled>Requisito a levantar</option>
                        {/* Populate with requisitosDisponibles */}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="comentario">Comentario (opcional):</label>
                    <textarea
                        id="comentario"
                        value={comentario}
                        onChange={(e) => setComentario(e.target.value)}
                        rows="3"
                        placeholder="Agregue un comentario si es necesario..."
                    />
                </div>
                <div className="form-group file-upload-group">
                    <div className="file-upload-info">
                        <label>Historial académico</label>
                        <div className="ayuda-text">
                            <FaQuestionCircle className="ayuda-icon" />
                            <span>¿Necesita ayuda? Presione aquí</span>
                        </div>
                    </div>
                    <div className="file-upload-input-area">
                        <label htmlFor="historialFile" className="file-upload-input">
                            <FaUpload className="upload-icon" />
                            <span>{fileName || 'Cargar PDF'}</span>
                            <input
                                type="file"
                                id="historialFile"
                                accept=".pdf"
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                                required={!isEditMode}
                            />
                        </label>
                        <p className="file-upload-caption">
                            Descargue y suba el PDF del registro de notas en el historial académico
                        </p>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" onClick={handleCancel} className="submit-button cancel-button">
                        Cancelar
                    </button>
                    <button type="submit" className="submit-button">
                        {isEditMode ? 'Guardar Cambios' : 'Crear Solicitud'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CrearLevantamientoForm;