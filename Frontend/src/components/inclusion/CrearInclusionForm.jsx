import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import './CrearInclusionForm.css';

const CrearInclusionForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id: paramId } = useParams();

    const solicitudToEdit = location.state?.solicitudToEdit;
    const isEditMode = !!solicitudToEdit;

    const [cursoIncluir, setCursoIncluir] = useState('');
    const [necesitaLevantar, setNecesitaLevantar] = useState('no');
    const [requisitoALevantar, setRequisitoALevantar] = useState('');
    const [situacionEspecial, setSituacionEspecial] = useState('');
    const [historialFile, setHistorialFile] = useState(null);
    const [fileName, setFileName] = useState('');

    // Dummy data - replace with actual data fetching if needed
    const cursosDisponiblesParaInclusion = [
        { id: 'ci1', nombre: 'Bases de Datos II' },
        { id: 'ci2', nombre: 'Ingeniería de Software I' },
        { id: 'ci3', nombre: 'Redes de Computadoras' },
        { id: 'ci4', nombre: 'Taller de Programación' },
    ];

    const requisitosDisponiblesParaLevantar = [
        { id: 'rl1', nombre: 'Bases de Datos I' },
        { id: 'rl2', nombre: 'Introducción a la Programación' },
        { id: 'rl3', nombre: 'Algoritmos y Estructuras de Datos' },
        { id: 'rl4', nombre: 'Matemática Discreta' },
    ];

    useEffect(() => {
        if (isEditMode && solicitudToEdit) {
            console.log("Editando solicitud:", solicitudToEdit);
            setCursoIncluir(solicitudToEdit.curso || ''); // 'curso' is used for 'cursoIncluir'
            setNecesitaLevantar(solicitudToEdit.necesitaLevantar || 'no');
            setRequisitoALevantar(solicitudToEdit.requisitoALevantar || '');
            setSituacionEspecial(solicitudToEdit.situacionEspecial || '');
            setFileName(solicitudToEdit.nombreArchivoHistorial || 'Archivo cargado previamente');
        }
    }, [isEditMode, solicitudToEdit]);

    const handleFileChange = (event) => {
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
        if (!cursoIncluir || (necesitaLevantar === 'si' && !requisitoALevantar) || (!isEditMode && !historialFile)) {
            alert("Por favor, complete todos los campos obligatorios. El PDF es obligatorio al crear.");
            return;
        }

        const commonData = {
            tipo: "Inclusión",
            curso: cursoIncluir,
            necesitaLevantar,
            requisitoALevantar: necesitaLevantar === 'si' ? requisitoALevantar : '',
            situacionEspecial,
            nombreArchivoHistorial: fileName,
        };

        if (isEditMode) {
            const updatedSolicitud = {
                ...solicitudToEdit,
                ...commonData,
                id: solicitudToEdit.id,
                fecha: solicitudToEdit.fecha 
            };
            navigate('/historialEstudiante', { state: { updatedSolicitud } });
        } else {
            const newSolicitud = {
                ...commonData,
                id: Date.now(),
                estado: 'Pendiente',
                fecha: new Date().toLocaleDateString('es-ES'),
            };
            navigate('/historialEstudiante', { state: { newSolicitud } });
        }
    };

    const handleCancel = () => {
        navigate('/historialEstudiante');
    };

    return (
        <div className="crear-inclusion-container">
            <div className="crear-inclusion-header">
                <button onClick={handleCancel} className="back-button">
                    <FaArrowLeft />
                </button>
                <h1>{isEditMode ? 'Modificar' : 'Crear'} solicitud de inclusión</h1>
            </div>
            <form onSubmit={handleSubmit} className="crear-inclusion-form">
                <div className="form-group">
                    <label htmlFor="cursoIncluir">Seleccione el curso para inclusión</label>
                    <select
                        id="cursoIncluir"
                        value={cursoIncluir}
                        onChange={(e) => setCursoIncluir(e.target.value)}
                        required
                        disabled={isEditMode} // Disable if editing
                    >
                        <option value="" disabled>Curso para inclusión</option>
                        {cursosDisponiblesParaInclusion.map(curso => (
                            <option key={curso.id} value={curso.nombre}>{curso.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="necesitaLevantar">¿Necesita levantar requisitos?</label>
                    <select
                        id="necesitaLevantar"
                        value={necesitaLevantar}
                        onChange={(e) => setNecesitaLevantar(e.target.value)}
                    >
                        <option value="no">No</option>
                        <option value="si">Sí</option>
                    </select>
                </div>

                {necesitaLevantar === 'si' && (
                    <div className="form-group">
                        <label htmlFor="requisitoALevantar">¿Cuál requisito desea levantar?</label>
                        <select
                            id="requisitoALevantar"
                            value={requisitoALevantar}
                            onChange={(e) => setRequisitoALevantar(e.target.value)}
                            required={necesitaLevantar === 'si'}
                        >
                            <option value="" disabled>Seleccione el requisito</option>
                            {requisitosDisponiblesParaLevantar.map(req => (
                                <option key={req.id} value={req.nombre}>{req.nombre}</option>
                            ))}
                        </select>
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="situacionEspecial">Situación especial (opcional):</label>
                    <textarea
                        id="situacionEspecial"
                        value={situacionEspecial}
                        onChange={(e) => setSituacionEspecial(e.target.value)}
                        rows="3"
                    />
                </div>

                <div className="form-group file-upload-group">
                    <div className="file-upload-info">
                        <label>Historial académico {isEditMode ? '(opcional si no desea cambiarlo)' : ''}</label>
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
                    <button type="button" onClick={handleCancel} className="submit-button   cancel-button">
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

export default CrearInclusionForm;