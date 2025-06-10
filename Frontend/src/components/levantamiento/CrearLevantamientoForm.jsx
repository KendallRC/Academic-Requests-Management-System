import React, { useState, useEffect, useContext } from 'react'; // Added useContext
import { useNavigate, useLocation, useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import { IoIosArrowBack } from "react-icons/io";
import axios from 'axios'; 
import './CrearLevantamientoForm.css'; 
import ModalMessage from '../../pages/ModalMessage'; 

const CrearLevantamientoForm = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const location = useLocation();

    const solicitudToEdit = location.state?.solicitudToEdit;
    const isEditMode = !!solicitudToEdit;

    const [cursoMatricular, setCursoMatricular] = useState('');
    const [requisitoLevantar, setRequisitoLevantar] = useState('');
    const [historialFile, setHistorialFile] = useState(null);
    const [fileName, setFileName] = useState('');

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Add state for anho and periodo
    const [anho, setAnho] = useState(new Date().getFullYear().toString());
    const [periodo, setPeriodo] = useState(''); 
    const [situacionEspecial, setSituacionEspecial ] = useState(''); 
    const [cursosActivosOptions, setCursosActivosOptions] = useState([]);
    const [isLoadingCursos, setIsLoadingCursos] = useState(false);
    const [errorCursos, setErrorCursos] = useState(null);

    // State for "cursos levantables" based on "cursoMatricular"
    const [cursosLevantablesOptions, setCursosLevantablesOptions] = useState([]);
    const [isLoadingCursosLevantables, setIsLoadingCursosLevantables] = useState(false);
    const [errorCursosLevantables, setErrorCursosLevantables] = useState(null);

    // State for current user's carnet
    const [currentUserCarnet, setCurrentUserCarnet] = useState(null);
    const [isLoadingUser, setIsLoadingUser] = useState(false);
    const [errorUser, setErrorUser] = useState(null);

    // State for help modal
    const [showHelpModal, setShowHelpModal] = useState(false);
    const [helpModalMessage, setHelpModalMessage] = useState('');

    // Fetch current user details (including carnet)
    useEffect(() => {
        const fetchCurrentUser = async () => {
            setIsLoadingUser(true);
            setErrorUser(null);
            try {
                const response = await axios.get(`${API_URL}/usuarios/me`, {
                    withCredentials: true, 
                });
                if (response.data && response.data.carne) {
                    setCurrentUserCarnet(response.data.carne);
                } else {
                    setErrorUser("No se pudo obtener el carnet del usuario.");
                }
            } catch (error) {
                console.error("Error fetching current user:", error);
                setErrorUser(error.response?.data?.error || "Error al cargar datos del usuario. Verifique su sesión.");
                setCurrentUserCarnet(null);
            } finally {
                setIsLoadingUser(false);
            }
        };
        fetchCurrentUser();
    }, [API_URL]);

    // Fetch active courses
    useEffect(() => {
        const fetchActiveCursos = async () => {
            setIsLoadingCursos(true);
            setErrorCursos(null);
            try {
                const response = await axios.get(`${API_URL}/curso/get_all`, {
                    withCredentials: true,
                });

                const activeCursos = response.data;
                setCursosActivosOptions(activeCursos || []);
                if (activeCursos.length === 0 && response.data.length > 0) {
                    console.warn("Cursos recibidos de /get_all, pero ninguno está activo.");
                } else if (response.data.length === 0) {
                     console.warn("No se recibieron cursos de /get_all.");
                }
            } catch (error) {
                console.error("Error fetching active courses:", error);
                setErrorCursos("No se pudieron cargar los cursos. Intente más tarde.");
                setCursosActivosOptions([]);
            } finally {
                setIsLoadingCursos(false);
            }
        };
        fetchActiveCursos();
    }, [API_URL]);
    
    // Effect for initializing form in edit mode (sets cursoMatricular, which triggers levantables loading)
    useEffect(() => {
        if (isEditMode && solicitudToEdit) {
            console.log("Editando solicitud:", solicitudToEdit);
            const cursoMatricularCode = solicitudToEdit.curso ? solicitudToEdit.curso.split(' ')[0] : '';
            setCursoMatricular(cursoMatricularCode); // This will trigger the effect to load levantables options
            // The line below is removed as pre-selection of requisitoLevantar is handled by a dedicated useEffect
            // setRequisitoLevantar(solicitudToEdit.curso_levantar || ''); 
            setSituacionEspecial(solicitudToEdit.situacion_especial || ''); 
            setFileName(solicitudToEdit.nombreArchivoHistorial || 'Archivo cargado previamente');
            setAnho(solicitudToEdit.anho ? solicitudToEdit.anho.toString() : new Date().getFullYear().toString());
            setPeriodo(solicitudToEdit.periodo || '');
        } else if (!isEditMode && location.state?.anho && location.state?.periodo) {
            setAnho(location.state.anho.toString());
            setPeriodo(location.state.periodo.toString());
        }
    }, [isEditMode, solicitudToEdit, location.state]);

    // Effect to fetch "cursos levantables" when cursoMatricular changes
    useEffect(() => {
        if (cursoMatricular) {
            const fetchCursosLevantables = async () => {
                setIsLoadingCursosLevantables(true);
                setErrorCursosLevantables(null);
                setCursosLevantablesOptions([]);
                setRequisitoLevantar(''); // Always reset when cursoMatricular changes
                try {
                    const response = await axios.get(`${API_URL}/curso/posibles_levantar`, {
                        params: { codigo_curso_matricular: cursoMatricular },
                        withCredentials: true,
                    });
                    if (response.data && response.data.length > 0) {
                        setCursosLevantablesOptions(response.data); // This will trigger pre-selection effect if in edit mode
                    } else {
                        setCursosLevantablesOptions([]);
                        setErrorCursosLevantables("No hay requisitos levantables para este curso.");
                    }
                } catch (error) {
                    console.error("Error fetching cursos levantables for course:", cursoMatricular, error);
                    setErrorCursosLevantables(`No se pudieron cargar los requisitos: ${error.response?.data?.error || error.message}`);
                    setCursosLevantablesOptions([]);
                } finally {
                    setIsLoadingCursosLevantables(false);
                }
            };
            fetchCursosLevantables();
        } else {
            setCursosLevantablesOptions([]);
            setRequisitoLevantar('');
        }
    }, [cursoMatricular, API_URL]);

    // Effect to pre-select requisitoLevantar in edit mode AFTER levantables options are loaded
    useEffect(() => {
        if (isEditMode && solicitudToEdit && cursoMatricular && cursosLevantablesOptions.length > 0) {
            const initialCursoMatricularCode = solicitudToEdit.curso ? solicitudToEdit.curso.split(' ')[0] : null;
            // Only set if the current cursoMatricular (which triggered levantables loading) is the one from solicitudToEdit
            if (cursoMatricular === initialCursoMatricularCode) {
                const targetRequisitoCode = solicitudToEdit.curso_levantar ? solicitudToEdit.curso_levantar.split(' ')[0] : '';
                const levantableCodes = cursosLevantablesOptions.map(opt => opt.codigo);
                if (levantableCodes.includes(targetRequisitoCode)) {
                    setRequisitoLevantar(targetRequisitoCode);
                } else if (targetRequisitoCode) {
                    console.warn(`El requisito a levantar '${targetRequisitoCode}' (de la solicitud a editar para el curso '${initialCursoMatricularCode}') no se encontró en las opciones cargadas. No será preseleccionado.`);
                }
            }
        }
    }, [isEditMode, solicitudToEdit, cursoMatricular, cursosLevantablesOptions]);


    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file && file.type === "application/pdf") {
            setHistorialFile(file);
            setFileName(file.name);
        } else {
            setHistorialFile(null);
            setFileName('');
            setModalTipo(1);
            setModalMensaje ("Por favor, cargue un archivo PDF.")
        }
    };

    const handleShowHelpModal = () => {
        setHelpModalMessage("¿Cómo descargo mi registro de notas?");
        setShowHelpModal(true);
    };

    const handleCloseHelpModal = () => {
        setShowHelpModal(false);
        setHelpModalMessage('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoadingUser) {
            setModalTipo(1);
            setModalMensaje ("Cargando datos del usuario, por favor espere.")
            return;
        }
        if (errorUser || !currentUserCarnet) {
            setModalTipo(1);
            setModalMensaje (errorUser || "No se pudo obtener el carnet del usuario. Por favor, intente recargar la página o inicie sesión nuevamente.")
            return;
        }
        console.log(cursoMatricular, requisitoLevantar, historialFile, anho, periodo);
        console.log( periodo);
        if (!cursoMatricular || !requisitoLevantar || (!isEditMode && !historialFile) || (!isEditMode && (!anho || !periodo))) {
            setModalTipo(1);
            setModalMensaje ("Por favor, complete todos los campos obligatorios: Curso a matricular, Requisito a levantar, Año y Período. El PDF es obligatorio al crear.")
            return;
        }

        if (!isEditMode && historialFile) {
            const formData = new FormData();
            formData.append('registro_notas', historialFile); 
            formData.append('carne', currentUserCarnet);

            try {
                setIsLoading (true);
                console.log("Validando registro de notas...");
                const validationResponse = await axios.post(
                    `${API_URL}/solicitudes/levantamiento/validar_registro_notas`,
                    formData,
                    { withCredentials: true }
                );

                if (!validationResponse.data || validationResponse.data.valor === false) {
                    setModalTipo(1);
                    setModalMensaje (`Error en la validación del registro de notas: ${validationResponse.data.mensaje || 'Respuesta inválida.'}`)
                    return; 
                }
                console.log("Registro de notas validado:", validationResponse.data.mensaje);
            } catch (error) {
                console.error("Error al validar el registro de notas:", error);
                setModalTipo(1);
                setModalMensaje (`Error al validar registro de notas: ${error.response?.data?.mensaje || error.message}`)
                return;
            } finally {
                setIsLoading (false);
            }
        }

        if (isEditMode) {
            const payload = {
                id_solicitud: solicitudToEdit.id,
                nuevo_curso_matricular: cursoMatricular, 
                nuevo_curso_levantar: requisitoLevantar,
                situacion_especial: situacionEspecial,
            };
            console.log("Modificando solicitud con payload:", payload);
            try {
                setIsLoading (true);
                const response = await axios.post(`${API_URL}/solicitudes/levantamiento/modificar`, payload, { withCredentials: true });
                if (response.data && response.data.valor) {
                    const updatedSolicitud = {
                        ...solicitudToEdit,
                        curso: cursoMatricular, // Keep 'curso' for consistency in HistorialEstudiante
                        requisitoLevantar,
                        situacionEspecial, // Keep for frontend display consistency
                        nombreArchivoHistorial: fileName, // Keep filename
                        // anho and periodo are not modified via this endpoint
                    };
                    console.log("Solicitud modificada exitosamente:", updatedSolicitud);
                    navigate('/historialEstudiante', { state: { updatedSolicitud } });
                } else {
                    setModalTipo(1);
                    setModalMensaje (`Error al modificar la solicitud: ${response.data.mensaje || 'Error desconocido'}`)
                }
            } catch (error) {
                console.error("Error al modificar la solicitud (Levantamiento):", error);
                setModalTipo(1);
                setModalMensaje(`Error al modificar la solicitud: ${error.response?.data?.mensaje || error.message}`);
            } finally {
                setIsLoading (false);
            }

        } else { // Create mode
            const payload = {
                carne: currentUserCarnet,
                periodo: parseInt(periodo), 
                anho: parseInt(anho),     
                curso_matricular: cursoMatricular,
                curso_levantar: requisitoLevantar,
                situacion_especial: situacionEspecial, 
            };

            try {
                setIsLoading (true);
                console.log("Creando nueva solicitud con payload:", payload);
                const response = await axios.post(`${API_URL}/solicitudes/levantamiento/crear`, payload, {
                    withCredentials: true,
                });
                if (response.data && response.data.valor) {
                    const newSolicitud = {
                        id: response.data.id_solicitud_creada || Date.now(),
                        tipo: "Levantamiento",
                        curso: cursoMatricular,
                        requisitoLevantar, // Store this for display if needed
                        situacionEspecial, // Store this for display
                        nombreArchivoHistorial: fileName,
                        estado: 'Pendiente',
                        fecha: new Date().toLocaleDateString('es-ES'),
                        anho: anho,
                        periodo: periodo,
                    };
                    navigate('/historialEstudiante', { state: { newSolicitud } });
                } else {
                    setModalTipo(1);
                    setModalMensaje(`Error al crear la solicitud: ${response.data.mensaje || 'Error desconocido'}`);
                }
            } catch (error) {
                console.error("Error al crear la solicitud (Levantamiento):", error);
                setModalTipo(1);
                setModalMensaje(`Error al crear la solicitud: ${error.response?.data?.mensaje || error.message}`);
            } finally {
                setIsLoading (false);
            }
        }
    };

    const handleCancel = () => {
        navigate('/historialEstudiante');
    };

    if (isLoadingUser) {
        return <div className="crear-levantamiento-container"><p>Cargando datos de usuario...</p></div>;
    }
    if (errorUser) {
        return <div className="crear-levantamiento-container"><p>Error: {errorUser} <button onClick={() => window.location.reload()}>Recargar</button></p></div>;
    }

    return (
        <div className="crear-levantamiento-container">
            {isLoading && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
            <div className="crear-levantamiento-header">
                <Link to={'/historialEstudiante'} className="edit-curso-icon-link">
                    <IoIosArrowBack className="edit-curso-header-icon" />
                </Link>
                <h1>{isEditMode ? 'Modificar' : 'Crear'} solicitud de levantamiento de requisitos</h1>
            </div>

            <form onSubmit={handleSubmit} className="crear-levantamiento-form">
                <div className="form-group">
                    <label htmlFor="cursoMatricular">Seleccione el curso a matricular</label>
                    <select 
                        id="cursoMatricular" 
                        value={cursoMatricular} 
                        onChange={(e) => setCursoMatricular(e.target.value)}
                        required
                    >
                        <option value="" disabled>{isLoadingCursos ? "Cargando..." : "Curso a matricular"}</option>
                        {cursosActivosOptions.map(c => <option key={c.codigo} value={c.codigo}>{c.nombre} ({c.codigo})</option>)}
                    </select>
                    {errorCursos && <p className="error-message">{errorCursos}</p>}
                </div>
                
                <div className="form-group">
                    <label htmlFor="requisitoLevantar">Seleccione el requisito a levantar</label>
                    <select 
                        id="requisitoLevantar" 
                        value={requisitoLevantar} 
                        onChange={(e) => setRequisitoLevantar(e.target.value)} 
                        required
                        disabled={!cursoMatricular || isLoadingCursosLevantables || cursosLevantablesOptions.length === 0}
                    >
                        <option value="" disabled>
                            {isLoadingCursosLevantables ? "Cargando requisitos..." :
                             !cursoMatricular ? "Seleccione curso a matricular" :
                             cursosLevantablesOptions.length === 0 ? "No hay requisitos levantables" : 
                             "Requisito a levantar"}
                        </option>
                        {cursosLevantablesOptions.map(r => <option key={r.codigo} value={r.codigo}>{r.nombre} ({r.codigo})</option>)}
                    </select>
                    {errorCursosLevantables && <p className="error-message">{errorCursosLevantables}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="comentario">Situación especial:</label>
                    <textarea
                        id="comentario"
                        value={situacionEspecial}
                        onChange={(e) => setSituacionEspecial(e.target.value)}
                        rows="3"
                        placeholder="Escriba su situación si es necesario..."
                    />
                </div>
                <div className="form-group file-upload-group">
                    <div className="file-upload-info">
                        <label>Registro de notas</label>
                        <div className="ayuda-text" onClick={handleShowHelpModal} style={{ cursor: 'pointer' }}>
                            <FaQuestionCircle className="ayuda-icon" />
                            <span>¿Necesita ayuda? Presione aquí</span>
                        </div>
                    </div>
                    <div className="file-upload-input-area">
                        <label htmlFor="historialFileLev" className="file-upload-input">
                            <FaUpload className="upload-icon" />
                            <span>{fileName || 'Cargar PDF'}</span>
                            <input
                                type="file"
                                id="historialFileLev"
                                accept=".pdf"
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                                disabled={isEditMode} // Disable file input in edit mode
                            />
                        </label>
                        <p className="file-upload-caption">
                            Descargue y suba el PDF del registro de notas.
                        </p>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" onClick={handleCancel} className="submit-button cancel-button">
                        Cancelar
                    </button>
                    <button 
                        type="submit" 
                        className="submit-button" 
                        disabled={solicitudToEdit?.estado === 'Rechazada' || solicitudToEdit?.estado === 'Aprobada' || isLoadingUser || isLoadingCursos}>
                        {isEditMode ? 'Guardar Cambios' : 'Crear Solicitud'}
                    </button>
                </div>
            </form>
            {showHelpModal && (
                <ModalMessage
                    tipo={6} // New type for image display
                    mensaje={helpModalMessage}
                    onClose={handleCloseHelpModal}
                />
            )}
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    setModalMensaje('');
                }}
            />
        </div>
    );
};

export default CrearLevantamientoForm;