import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation, useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import { IoIosArrowBack } from "react-icons/io";
import ModalMessage from '../../pages/ModalMessage';
import axios from 'axios';
import './CrearInclusionForm.css';

const CrearInclusionForm = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const location = useLocation();
    const solicitudToEdit = location.state?.solicitudToEdit;
    const isEditMode = !!solicitudToEdit;

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const [cursoIncluir, setCursoIncluir] = useState('');
    const [necesitaLevantar, setNecesitaLevantar] = useState(false);
    const [requisitoALevantar, setRequisitoALevantar] = useState('');
    const [situacionEspecial, setSituacionEspecial] = useState('');

    const [historialFile, setHistorialFile] = useState(null);
    const [registroNotasFile, setRegistroNotasFile] = useState(null);
    
    const [fileName, setFileName] = useState('');
    const [fileNameRegistroNotas, setFileNameRegistroNotas] = useState('');

    const [periodo, setPeriodo] = useState('');
    const [anho, setAnho] = useState(new Date().getFullYear().toString());
    const [grupo, setGrupo] = useState('');
    const [showHelpModal, setShowHelpModal] = useState(false);
    // State for fetched courses
    const [cursosActivosOptions, setCursosActivosOptions] = useState([]);
    const [currentUserCarnet, setCurrentUserCarnet] = useState(null);
    const [isLoadingCursos, setIsLoadingCursos] = useState(false);
    const [errorCursos, setErrorCursos] = useState(null);
    const [helpModalMessage, setHelpModalMessage] = useState('');

    // State for fetched groups based on selected course
    const [gruposOptions, setGruposOptions] = useState([]);
    const [isLoadingGrupos, setIsLoadingGrupos] = useState(false);
    const [errorGrupos, setErrorGrupos] = useState(null);

    // State for fetched "cursos levantables" based on "cursoIncluir"
    const [cursosLevantablesOptions, setCursosLevantablesOptions] = useState([]);
    const [isLoadingCursosLevantables, setIsLoadingCursosLevantables] = useState(false);
    const [errorCursosLevantables, setErrorCursosLevantables] = useState(null);

    useEffect(() => {
        const fetchCurrentUser = async () => {
            try {
                const response = await axios.get(`${API_URL}/usuarios/me`, {
                    withCredentials: true, // Crucial for sending the cookie
                });
                if (response.data && response.data.carne) {
                    await setCurrentUserCarnet(response.data.carne);
                } 
            } catch (error) {
                console.error("Error fetching current user:", error);
                setCurrentUserCarnet(null);
            } 
        };
        fetchCurrentUser();
    }, [API_URL]);

    useEffect(() => {
        const fetchActiveCursos = async () => {
            try {
                const response = await axios.get(`${API_URL}/curso/get_all`, { 
                    withCredentials: true,
                });
                const activeCursos = response.data.filter(curso => curso.estado === true || curso.activo === true);
                setCursosActivosOptions(activeCursos || []);

                if (activeCursos.length === 0 && response.data.length > 0) {
                    console.warn("Cursos recibidos de /get_all, pero ninguno está activo según el filtro 'estado: true' o 'activo: true'.");
                } else if (response.data.length === 0) {
                     console.warn("No se recibieron cursos de /get_all.");
                }

            } catch (error) {
                console.error("Error fetching active courses:", error);
                setErrorCursos("No se pudieron cargar los cursos. Intente más tarde.");
                setCursosActivosOptions([]);
            } 
        };

        fetchActiveCursos();
    }, [API_URL]);

    // useEffect to fetch groups when cursoIncluir changes
    useEffect(() => {
        if (cursoIncluir) {
            const fetchGruposByCurso = async () => {
                setIsLoadingGrupos(true);
                setErrorGrupos(null);
                setGruposOptions([]); // Reset previous options
                // Reset selected group when course changes. Effect 3 will handle pre-selection for edit mode.
                setGrupo(''); 
                try {
                    const response = await axios.get(`${API_URL}/grupos/filter_by_codigo_curso`, {
                        params: { codigo_curso: cursoIncluir },
                        withCredentials: true,
                    });
                    if (response.data && response.data.length > 0) {
                        setGruposOptions(response.data); // This will trigger Effect 3
                    } else {
                        setGruposOptions([]);
                        setErrorGrupos("No hay grupos disponibles para este curso o el curso no existe.");
                    }
                } catch (error) {
                    console.error("Error fetching groups for course:", cursoIncluir, error);
                    setErrorGrupos(`No se pudieron cargar los grupos: ${error.response?.data?.error || error.message}`);
                    setGruposOptions([]);
                } finally {
                    setIsLoadingGrupos(false);
                }
            };
            fetchGruposByCurso();
        } else {
            setGruposOptions([]); // Clear groups if no course is selected
            setGrupo(''); // Clear selected group
        }
    }, [cursoIncluir, API_URL]);

    // useEffect to fetch "cursos levantables" when cursoIncluir or necesitaLevantar changes
    useEffect(() => {
        if (necesitaLevantar === true && cursoIncluir) {
            const fetchCursosLevantables = async () => {
                setIsLoadingCursosLevantables(true);
                setErrorCursosLevantables(null);
                setCursosLevantablesOptions([]); // Reset previous options
                setRequisitoALevantar(''); // Reset selected requisito
                try {
                    const response = await axios.get(`${API_URL}/curso/posibles_levantar`, {
                        params: { codigo_curso_matricular: cursoIncluir },
                        withCredentials: true,
                    });
                    if (response.data && response.data.length > 0) {
                        setCursosLevantablesOptions(response.data);
                    } else {
                        setCursosLevantablesOptions([]);
                        setErrorCursosLevantables("No hay requisitos levantables para este curso o el curso no existe.");
                    }
                } catch (error) {
                    console.error("Error fetching cursos levantables for course:", cursoIncluir, error);
                    setErrorCursosLevantables(`No se pudieron cargar los requisitos levantables: ${error.response?.data?.error || error.message}`);
                    setCursosLevantablesOptions([]);
                } finally {
                    setIsLoadingCursosLevantables(false);
                }
            };
            fetchCursosLevantables();
        } else {
            setCursosLevantablesOptions([]); // Clear options if not applicable
            setRequisitoALevantar(''); // Clear selected requisito
        }
    }, [cursoIncluir, necesitaLevantar, API_URL]);

    // Effect 1: Initialize basic form fields from solicitudToEdit
    useEffect(() => {
            console.log("Creating new inclusion form with provided anho and periodo from state:", location.state);
        if (isEditMode && solicitudToEdit) {
            const cursoCodeToSet = solicitudToEdit.curso ? solicitudToEdit.curso.split(' ')[0] : '';
            setCursoIncluir(cursoCodeToSet); // This will trigger group loading and potentially levantamiento options loading

            // Set necesitaLevantar based on whether curso_levantar exists in the solicitudToEdit.
            // This will make the "requisitoALevantar" section visible and trigger option loading.
            const shouldNecesitaLevantar = !!(solicitudToEdit.curso_levantar && solicitudToEdit.curso_levantar.trim() !== '' && solicitudToEdit.curso_levantar !== 'N/A');
            setNecesitaLevantar(shouldNecesitaLevantar);
            // Do NOT set requisitoALevantar here; a dedicated effect (Effect 4) will handle it after options are loaded.

            setSituacionEspecial(solicitudToEdit.situacion_especial || '');
            setFileName(solicitudToEdit.nombreArchivoHistorial || 'Archivo cargado previamente');
            setPeriodo(solicitudToEdit.periodo || '');
            setAnho(solicitudToEdit.anho ? solicitudToEdit.anho.toString() : new Date().getFullYear().toString());
            // Grupo will be set by Effect 3 (for groups) after groups are loaded
        }   else if (!isEditMode && location.state?.anho && location.state?.periodo) {
            // For create mode, prefill anho and periodo if passed in state
            setAnho(location.state.anho.toString());
            setPeriodo(location.state.periodo.toString());
        }
    }, [isEditMode, solicitudToEdit, location.state]);

    // Effect 2: Fetch groups when cursoIncluir changes, and reset grupo selection
    useEffect(() => {
        if (cursoIncluir) {
            const fetchGruposByCurso = async () => {
                setIsLoadingGrupos(true);
                setErrorGrupos(null);
                setGruposOptions([]);
                setGrupo(''); // Reset group when course changes; Effect 3 will set it if in edit mode for the initial course
                try {
                    const response = await axios.get(`${API_URL}/grupos/filter_by_codigo_curso`, {
                        params: { codigo_curso: cursoIncluir },
                        withCredentials: true,
                    });
                    if (response.data && response.data.length > 0) {
                        setGruposOptions(response.data); // This will trigger Effect 3
                    } else {
                        setGruposOptions([]);
                        setErrorGrupos("No hay grupos disponibles para este curso o el curso no existe.");
                    }
                } catch (error) {
                    console.error("Error fetching groups for course:", cursoIncluir, error);
                    setErrorGrupos(`No se pudieron cargar los grupos: ${error.response?.data?.error || error.message}`);
                    setGruposOptions([]);
                } finally {
                    setIsLoadingGrupos(false);
                }
            };
            fetchGruposByCurso();
        } else {
            setGruposOptions([]);
            setGrupo('');
        }
    }, [cursoIncluir, API_URL]); // Depends only on cursoIncluir and API_URL

    // Effect 3: Set the grupo from solicitudToEdit if in edit mode and groups for that course are loaded
    useEffect(() => {
        if (isEditMode && solicitudToEdit && cursoIncluir && gruposOptions.length > 0) {
            const initialCursoCodeInEdit = solicitudToEdit.curso ? solicitudToEdit.curso.split(' ')[0] : null;
            // Only set if the current cursoIncluir (which triggered group loading) is the one from solicitudToEdit
            if (cursoIncluir === initialCursoCodeInEdit) {
                const targetGrupo = solicitudToEdit.grupo !== null && solicitudToEdit.grupo !== undefined
                    ? solicitudToEdit.grupo.toString() // Ensure it's a string for comparison
                    : '';
                // Check if this targetGrupo exists in the newly loaded gruposOptions
                if (gruposOptions.some(opt => opt.numero.toString() === targetGrupo)) {
                    setGrupo(targetGrupo);
                } else if (targetGrupo) { 
                    // If solicitudToEdit had a group, but it's not in the options for the current course
                    console.warn(`El grupo '${targetGrupo}' de la solicitud a editar (curso '${initialCursoCodeInEdit}') no se encontró en las opciones de grupo cargadas. El grupo no será preseleccionado.`);
                    // setGrupo(''); // Effect 2 already cleared it, or it remains empty if no match.
                }
            }
        }
    }, [isEditMode, solicitudToEdit, cursoIncluir, gruposOptions]); // This effect depends on gruposOptions

    // Effect 4: Set the requisitoALevantar from solicitudToEdit if in edit mode and levantamiento options are loaded
    useEffect(() => {
        if (isEditMode && solicitudToEdit && necesitaLevantar === true && cursoIncluir && cursosLevantablesOptions.length > 0) {
            // Ensure we are setting for the course that was initially in solicitudToEdit (cursoIncluir)
            const initialCursoIncluirCode = solicitudToEdit.curso ? solicitudToEdit.curso.split(' ')[0] : null;
            if (cursoIncluir === initialCursoIncluirCode) {
                const targetRequisitoCode = solicitudToEdit.curso_levantar;
                
                // Check if this targetRequisitoCode exists in the newly loaded cursosLevantablesOptions
                // Since the select is disabled in edit mode, we set it regardless of whether it's in options,
                // but it's good practice to ensure it would be valid if it were enabled.
                // The backend will ultimately validate.
                if (targetRequisitoCode) {
                    const levantableCodes = cursosLevantablesOptions.map(opt => opt.codigo);
                    if (levantableCodes.includes(targetRequisitoCode)) {
                        setRequisitoALevantar(targetRequisitoCode);
                    } else {
                        // If the exact code isn't found, still set it as it's from solicitudToEdit and the field is disabled.
                        // Log a warning.
                        console.warn(`El requisito a levantar '${targetRequisitoCode}' de la solicitud (ID: ${solicitudToEdit.id}) para el curso a incluir '${initialCursoIncluirCode}' no se encontró en las opciones de levantamiento cargadas, pero se preseleccionará ya que el campo está deshabilitado en modo edición.`);
                        setRequisitoALevantar(targetRequisitoCode);
                    }
                } else {
                     setRequisitoALevantar(''); // If solicitudToEdit.curso_levantar was null/empty
                }
            }
        }
        // If necesitaLevantar becomes false while in edit mode (e.g. if data changed), ensure requisitoALevantar is cleared.
        // The effect that loads cursosLevantablesOptions already handles clearing when necesitaLevantar is false.
    }, [isEditMode, solicitudToEdit, necesitaLevantar, cursoIncluir, cursosLevantablesOptions]);


    const handleFileChangeInformeMatricula = (event) => {
        const file = event.target.files[0];
        if (file && file.type === "application/pdf") {
            setHistorialFile(file);
            setFileName(file.name);
        } else {
            setHistorialFile(null);
            setFileName('');
            setModalTipo (1);
            setModalMensaje ("Por favor, cargue un archivo PDF.")
        }
    };

    const handleFileChangeRegistroNotas = (event) => {
        const file = event.target.files[0];
        if (file && file.type === "application/pdf") {
            setRegistroNotasFile(file);
            setFileNameRegistroNotas(file.name);
        } else {
            setRegistroNotasFile(null);
            setFileNameRegistroNotas('');
            setModalTipo (1);
            setModalMensaje ("Por favor, cargue un archivo PDF.")
        }
    };


    const handleSubmit = async (event) => {
        event.preventDefault();
        
        if (
            !cursoIncluir || 
            (necesitaLevantar === true && !requisitoALevantar ) || 
            (necesitaLevantar === true && !isEditMode && !registroNotasFile) || 
            (!isEditMode && !historialFile) || // PDF is mandatory for new submissions
            (!periodo || !anho || !grupo) // Periodo, año, and grupo are mandatory for new submissions
        ) {
            setModalTipo (1);
            setModalMensaje ("Por favor, complete todos los campos obligatorios: Curso, Grupo, Periodo, Año. El PDF del historial es obligatorio al crear una nueva solicitud. Si tambien esta levantando requisitos, el PDF del registro de notas también es obligatorio.");
            return;
        }
        
        if (isEditMode && !grupo) {
            setModalTipo (1);
            setModalMensaje ("Por favor, especifique el grupo para modificar la solicitud.")
            return;
        }
        if (!isEditMode && historialFile) {
            if (currentUserCarnet === null) {
                setModalTipo (1);
                setModalMensaje ("No se pudo obtener el carnet del usuario para la validación del informe. Por favor, inicie sesión nuevamente.")
                return;
            }
            
            const formDataInforme = new FormData();
            formDataInforme.append('informe', historialFile); // Backend expects the file under the key 'informe'
            formDataInforme.append('carne', currentUserCarnet);
            formDataInforme.append('periodo', periodo); // Send as string, backend can parse if needed
            formDataInforme.append('anho', anho);       // Send as string

            try {
                setIsLoading (true);
                console.log("Validando informe de matrícula...");
                const validationResponse = await axios.post(
                    `${API_URL}/solicitudes/inclusion/validar_informe_matricula`,
                    formDataInforme,
                    {
                        headers: {
                            // 'Content-Type': 'multipart/form-data' is usually set automatically by axios when using FormData
                        },
                        withCredentials: true,
                    }
                );

                if (!validationResponse.data || validationResponse.data.valor === false) { // Check for explicit false too
                    setModalTipo (1);
                    setModalMensaje (`Error en la validación del informe de matrícula: ${validationResponse.data.mensaje || 'Respuesta inválida del servidor.'}`)
                    return; // Stop submission if PDF validation fails
                }
                console.log("Informe de matrícula validado exitosamente:", validationResponse.data.mensaje);
            } catch (error) {
                console.error("Error al validar el informe de matrícula:", error);
                setModalTipo (1);
                setModalMensaje (`Error al conectar con el servicio de validación de informe: ${error.response?.data?.mensaje || error.response?.data?.error || error.message}`)
                return; // Stop submission on API error during validation
            } finally {
                setIsLoading (false);
            }
        }
        // --- End of PDF Validation ---
        
        if (!isEditMode && necesitaLevantar && registroNotasFile) {
            const formData = new FormData();
            formData.append('registro_notas', registroNotasFile); 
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
                curso: cursoIncluir,
                grupo: grupo,
                situacion_especial: situacionEspecial,
                requiere_levantamiento: necesitaLevantar,
            };

            try {
                setIsLoading (true);
                const response = await axios.post(`${API_URL}/solicitudes/inclusion/editar`, payload, {
                    withCredentials: true,
                });
                if (response.data && response.data.valor) {
                    const updatedSolicitud = {
                        ...solicitudToEdit,
                        curso: cursoIncluir,
                        necesitaLevantar: necesitaLevantar,
                        requisitoALevantar: necesitaLevantar === true ? requisitoALevantar : '',
                        situacionEspecial: situacionEspecial,
                        nombreArchivoHistorial: fileName, // Keep existing or new filename for display
                        periodo: solicitudToEdit.periodo, // Periodo and Anho are not part of edit payload
                        anho: solicitudToEdit.anho,
                        grupo: grupo,
                    };
                    navigate('/historialEstudiante', { state: { updatedSolicitud } });
                } else {
                    setModalTipo (1);
                    setModalMensaje (`Error al modificar la solicitud: ${response.data.mensaje || 'Error desconocido'}`);
                }
            } catch (error) {
                console.error("Error al modificar la solicitud:", error);
                setModalTipo (1);
                setModalMensaje (`Error al modificar la solicitud: ${error.response?.data?.mensaje || error.message}`);
            } finally{
                setIsLoading (false);
            }
        } else { // Create mode (now proceeds after successful PDF validation)
            if (!currentUserCarnet) {
                setModalTipo (1);
                setModalMensaje ("No se pudo obtener el carnet del usuario. Por favor, inicie sesión nuevamente.");
                return;
            }
            const payload = {
                carne: currentUserCarnet,
                periodo: parseInt(periodo), 
                anho: parseInt(anho),       // Backend for /crear expects int
                curso_matricular: cursoIncluir,
                grupo: grupo,
                curso_levantar: necesitaLevantar === true ? requisitoALevantar : null,
                situacion_especial: situacionEspecial,
            };

            try {
                setIsLoading (true);
                const response = await axios.post(`${API_URL}/solicitudes/inclusion/crear`, payload, {
                    withCredentials: true,
                });
                if (response.data && response.data.valor) {
                    const newSolicitud = {
                        id: response.data.id_solicitud_creada || Date.now(), // Use backend ID if provided
                        tipo: "Inclusión",
                        curso: cursoIncluir,
                        necesitaLevantar: necesitaLevantar,
                        requisitoALevantar: necesitaLevantar === true ? requisitoALevantar : '',
                        situacionEspecial: situacionEspecial,
                        nombreArchivoHistorial: fileName, // Store the name of the validated file
                        estado: 'Pendiente', 
                        fecha: new Date().toLocaleDateString('es-ES'),
                        periodo: periodo,
                        anho: anho,
                        grupo: grupo,
                    };
                    navigate('/historialEstudiante', { state: { newSolicitud } });
                } else {
                    setModalTipo (1);
                    setModalMensaje(`Error al crear la solicitud: ${response.data.mensaje || 'Error desconocido'}`);
                }
            } catch (error) {
                console.error("Error al crear la solicitud:", error);
                setModalTipo (1);
                setModalMensaje (`Error al crear la solicitud: ${error.response?.data?.mensaje || error.message}`);
            } finally {
                setIsLoading (false);
            }
        }
    };

    const handleCancel = () => {
        navigate('/historialEstudiante');
    };
    
    const handleShowHelpModal = () => {
        setHelpModalMessage("¿Cómo descargo mi informe de matricula?");
        setShowHelpModal(true);
    };

    const handleCloseHelpModal = () => {
        setShowHelpModal(false);
        setHelpModalMessage('');
    };

    return (
        <div className="crear-inclusion-container">
            {isLoading && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
            <div className="crear-inclusion-header">
                <Link to={'/historialEstudiante'} className="edit-curso-icon-link">
                    <IoIosArrowBack className="edit-curso-header-icon" />
                </Link>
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
                        disabled={ isLoadingCursos}
                    >
                        <option value="" disabled>{isLoadingCursos ? "Cargando cursos..." : "Curso para inclusión"}</option>
                        {cursosActivosOptions.map(curso => (
                            <option 
                                key={curso.codigo} 
                                value={curso.codigo}
                            >{curso.codigo} {curso.nombre} 
                            </option>
                        ))}
                    </select>
                    {errorCursos && <p className="error-message">{errorCursos}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="grupo">Grupo:</label>
                    <select
                        id="grupo"
                        value={grupo}
                        onChange={(e) => setGrupo(e.target.value)}
                        required
                        disabled={!cursoIncluir || isLoadingGrupos || gruposOptions.length === 0}
                    >
                        <option value="" disabled>
                            {isLoadingGrupos ? "Cargando grupos..." : (cursoIncluir ? (gruposOptions.length === 0 ? "No hay grupos" : "Seleccione un grupo") : "Seleccione un curso primero")}
                        </option>
                        {gruposOptions.map(g => (
                            // Assuming backend returns 'numero' for group number
                            <option key={g.id || g.numero} value={g.numero.toString()}>{`Grupo ${g.numero}`}</option> 
                        ))}
                    </select>
                    {errorGrupos && <p className="error-message">{errorGrupos}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="necesitaLevantar">¿Necesita levantar requisitos?</label>
                    <select
                        id="necesitaLevantar"
                        value={necesitaLevantar}
                        onChange={(e) => setNecesitaLevantar(e.target.value === 'true')}
                        required
                        disabled={isEditMode}
                    >
                        <option value={false}>No</option>
                        <option value={true}>Sí</option>
                    </select>
                </div>

                {necesitaLevantar === true && (
                    <>
                        <div className="form-group">
                            <label htmlFor="requisitoALevantar">¿Cuál requisito desea levantar?</label>
                            <select
                                id="requisitoALevantar"
                                value={requisitoALevantar}
                                onChange={(e) => setRequisitoALevantar(e.target.value)}
                                required={necesitaLevantar === true}
                                disabled={isEditMode || isLoadingCursosLevantables || !cursoIncluir || cursosLevantablesOptions.length === 0}
                            >
                                <option value="" disabled>
                                    {isLoadingCursosLevantables ? "Cargando requisitos..." : 
                                    !cursoIncluir ? "Seleccione primero el curso a incluir" :
                                    cursosLevantablesOptions.length === 0 ? "No hay requisitos levantables" : 
                                    "Seleccione el requisito"}
                                </option>
                                {cursosLevantablesOptions.map(curso => (
                                    <option key={curso.codigo} value={curso.codigo}>{curso.nombre} ({curso.codigo})</option>
                                ))}
                            </select>
                            {errorCursosLevantables && <p className="error-message">{errorCursosLevantables}</p>}
                        </div>
                        
                        {!isEditMode && (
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
                                        <span>{fileNameRegistroNotas || 'Cargar PDF'}</span>
                                        <input
                                            type="file"
                                            id="historialFileLev"
                                            accept=".pdf"
                                            onChange={handleFileChangeRegistroNotas}
                                            style={{ display: 'none' }}
                                            disabled={isEditMode} // Disable file input in edit mode
                                        />
                                    </label>
                                    <p className="file-upload-caption">
                                        Descargue y suba el PDF del registro de notas.
                                    </p>
                                </div>
                            </div>
                        )}
                        </>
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
                {!isEditMode && (
                <div className="form-group file-upload-group">
                    <div className="file-upload-info" style={{ cursor: 'pointer' }}>
                        <label>Informe de matrícula</label>
                        <div className="ayuda-text" onClick={handleShowHelpModal} >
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
                                onChange={handleFileChangeInformeMatricula}
                                style={{ display: 'none' }}
                                disabled={isEditMode} // Disable if editing and file already exists
                            />
                        </label>
                        <p className="file-upload-caption">
                            Descargue y suba el PDF del informe de matrícula desde el portal del estudiante.
                        </p>
                    </div>
                </div>
                )}
                <div className="form-actions">
                    <button type="button" onClick={handleCancel} className="submit-button cancel-button">
                        Cancelar
                    </button>
                    <button 
                        type="submit" 
                        className="submit-button"
                        disabled={solicitudToEdit?.estado === 'Aprobada' || solicitudToEdit?.estado === 'Rechazada' || isLoadingGrupos || isLoadingCursos || isLoadingCursosLevantables}
                    >
                        {isEditMode ? 'Guardar Cambios' : 'Crear Solicitud'}
                    </button>
                </div>
            </form>
            {showHelpModal && (
                <ModalMessage
                    tipo={7} // New type for image display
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

export default CrearInclusionForm;