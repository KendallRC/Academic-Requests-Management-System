import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import axios from 'axios';
import { AuthContext } from '../../contexts/authcontext/Index';
import './CrearInclusionForm.css';

const CrearInclusionForm = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const solicitudToEdit = location.state?.solicitudToEdit;
    const isEditMode = !!solicitudToEdit;

    const [cursoIncluir, setCursoIncluir] = useState('');
    const [necesitaLevantar, setNecesitaLevantar] = useState('no');
    const [requisitoALevantar, setRequisitoALevantar] = useState('');
    const [situacionEspecial, setSituacionEspecial] = useState('');
    const [historialFile, setHistorialFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const [periodo, setPeriodo] = useState('');
    const [anho, setAnho] = useState(new Date().getFullYear().toString());
    const [grupo, setGrupo] = useState('');

    // State for fetched courses
    const [cursosActivosOptions, setCursosActivosOptions] = useState([]);
    const [currentUserCarnet, setCurrentUserCarnet] = useState(null);
    const [isLoadingCursos, setIsLoadingCursos] = useState(false);
    const [errorCursos, setErrorCursos] = useState(null);

    // Fetch active courses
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
                const response = await axios.get(`${API_URL}/curso/get_all`, { // Changed to /get_all as per your selection
                    withCredentials: true,
                });
                // Filter for active courses if /get_all returns all courses
                // Assuming response.data is an array of courses and each course has an 'estado' (boolean) or 'activo' (boolean) field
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

    useEffect(() => {
        // console.log("Creating or editing inclusion form, isEditMode:", anho);
        // console.log(periodo)
        if (isEditMode && solicitudToEdit) {
            // console.log("Editando solicitud:", solicitudToEdit);
            setCursoIncluir(solicitudToEdit.curso || ''); 
            setNecesitaLevantar(solicitudToEdit.necesitaLevantar || 'no');
            setRequisitoALevantar(solicitudToEdit.requisitoALevantar || '');
            setSituacionEspecial(solicitudToEdit.situacionEspecial || '');
            setFileName(solicitudToEdit.nombreArchivoHistorial || 'Archivo cargado previamente');
            // Populate new fields if available in solicitudToEdit (adjust keys as needed)
            setPeriodo(solicitudToEdit.periodo || '');
            setAnho(solicitudToEdit.anho || new Date().getFullYear().toString());
            setGrupo(solicitudToEdit.grupo || '');
        }   else if (!isEditMode && location.state?.anho && location.state?.periodo) {
            setAnho(location.state.anho.toString());
            setPeriodo(location.state.periodo.toString());
        }
    }, [isEditMode, solicitudToEdit,  location.state ]);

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

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        // Initial form field validations
        if (!cursoIncluir || 
            (necesitaLevantar === 'si' && !requisitoALevantar) || 
            (!isEditMode && !historialFile) || // PDF is mandatory for new submissions
            (!periodo || !anho || !grupo) // Periodo, año, and grupo are mandatory for new submissions
           ) {
            alert("Por favor, complete todos los campos obligatorios: Curso, Grupo, Periodo, Año. El PDF del historial es obligatorio al crear una nueva solicitud.");
            return;
        }
        
        // For edit mode, ensure grupo is present (if your backend requires it for edits)
        // This specific validation might depend on your backend's edit logic.
        // The provided /inclusion/editar route doesn't show 'periodo' or 'anho' as editable.
        if (isEditMode && !grupo) { 
            alert("Por favor, especifique el grupo para modificar la solicitud.");
            return;
        }

        // --- Validate Informe de Matrícula PDF for NEW inclusions ---
        if (!isEditMode && historialFile) {
            if (!user || !user.carnet) {
                alert("No se pudo obtener el carnet del usuario para la validación del informe. Por favor, inicie sesión nuevamente.");
                return;
            }
            // Periodo and Anho are already checked above, but good to ensure they are set before use.

            const formData = new FormData();
            formData.append('informe', historialFile); // Backend expects the file under the key 'informe'
            formData.append('carne', user.carnet);
            formData.append('periodo', periodo); // Send as string, backend can parse if needed
            formData.append('anho', anho);       // Send as string

            try {
                console.log("Validando informe de matrícula...");
                const validationResponse = await axios.post(
                    `${API_URL}/solicitudes/inclusion/validar_informe_matricula`,
                    formData,
                    {
                        headers: {
                            // 'Content-Type': 'multipart/form-data' is usually set automatically by axios when using FormData
                        },
                        withCredentials: true,
                    }
                );

                if (!validationResponse.data || validationResponse.data.valor === false) { // Check for explicit false too
                    alert(`Error en la validación del informe de matrícula: ${validationResponse.data.mensaje || 'Respuesta inválida del servidor.'}`);
                    return; // Stop submission if PDF validation fails
                }
                console.log("Informe de matrícula validado exitosamente:", validationResponse.data.mensaje);
                // If validation is successful, proceed to the main submission logic below
            } catch (error) {
                console.error("Error al validar el informe de matrícula:", error);
                alert(`Error al conectar con el servicio de validación de informe: ${error.response?.data?.mensaje || error.response?.data?.error || error.message}`);
                return; // Stop submission on API error during validation
            }
        }
        // --- End of PDF Validation ---


        if (isEditMode) {
            const payload = {
                id_solicitud: solicitudToEdit.id,
                curso: cursoIncluir,
                grupo: grupo,
                situacion_especial: situacionEspecial,
                requiere_levantamiento: necesitaLevantar,
            };

            try {
                const response = await axios.post(`${API_URL}/solicitudes/inclusion/editar`, payload, {
                    withCredentials: true,
                });
                if (response.data && response.data.valor) {
                    const updatedSolicitud = {
                        ...solicitudToEdit,
                        curso: cursoIncluir,
                        necesitaLevantar: necesitaLevantar,
                        requisitoALevantar: necesitaLevantar === 'si' ? requisitoALevantar : '',
                        situacionEspecial: situacionEspecial,
                        nombreArchivoHistorial: fileName, // Keep existing or new filename for display
                        periodo: solicitudToEdit.periodo, // Periodo and Anho are not part of edit payload
                        anho: solicitudToEdit.anho,
                        grupo: grupo,
                    };
                    navigate('/historialEstudiante', { state: { updatedSolicitud } });
                } else {
                    alert(`Error al modificar la solicitud: ${response.data.mensaje || 'Error desconocido'}`);
                }
            } catch (error) {
                console.error("Error al modificar la solicitud:", error);
                alert(`Error al modificar la solicitud: ${error.response?.data?.mensaje || error.message}`);
            }
        } else { // Create mode (now proceeds after successful PDF validation)
            if (!user || !user.carnet) { 
                // This check is technically redundant if the PDF validation block ran,
                // but kept for safety in case the flow changes or PDF is not always required.
                alert("No se pudo obtener el carnet del usuario. Por favor, inicie sesión nuevamente.");
                return;
            }
            const payload = {
                carne: user.carnet,
                periodo: parseInt(periodo), // Backend for /crear expects int
                anho: parseInt(anho),       // Backend for /crear expects int
                curso_matricular: cursoIncluir,
                grupo: grupo,
                curso_levantar: necesitaLevantar === 'si' ? requisitoALevantar : null,
                situacion_especial: situacionEspecial,
                // The actual file (historialFile) is not sent to /inclusion/crear
                // Only its validation status is confirmed by the previous step.
            };

            try {
                const response = await axios.post(`${API_URL}/solicitudes/inclusion/crear`, payload, {
                    withCredentials: true,
                });
                if (response.data && response.data.valor) {
                    const newSolicitud = {
                        id: response.data.id_solicitud_creada || Date.now(), // Use backend ID if provided
                        tipo: "Inclusión",
                        curso: cursoIncluir,
                        necesitaLevantar: necesitaLevantar,
                        requisitoALevantar: necesitaLevantar === 'si' ? requisitoALevantar : '',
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
                    alert(`Error al crear la solicitud: ${response.data.mensaje || 'Error desconocido'}`);
                }
            } catch (error) {
                console.error("Error al crear la solicitud:", error);
                alert(`Error al crear la solicitud: ${error.response?.data?.mensaje || error.message}`);
            }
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
                        disabled={(isEditMode && !!solicitudToEdit?.curso) || isLoadingCursos}
                    >
                        <option value="" disabled>{isLoadingCursos ? "Cargando cursos..." : "Curso para inclusión"}</option>
                        {cursosActivosOptions.map(curso => (
                            // Assuming backend returns 'codigo' as unique ID and 'nombre' for display
                            <option key={curso.codigo} value={curso.codigo}>{curso.nombre} ({curso.codigo})</option>
                        ))}
                    </select>
                    {errorCursos && <p className="error-message">{errorCursos}</p>}
                </div>

                {/* Grupo, Periodo, Año fields ... */}
                <div className="form-group">
                    <label htmlFor="grupo">Grupo:</label>
                    <input
                        type="text"
                        id="grupo"
                        value={grupo}
                        onChange={(e) => setGrupo(e.target.value)}
                        required
                        placeholder="Ej: 10 o A"
                    />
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
                            disabled={isLoadingCursos}
                        >
                            <option value="" disabled>{isLoadingCursos ? "Cargando cursos..." : "Seleccione el requisito"}</option>
                            {cursosActivosOptions.map(curso => (
                                // Assuming backend returns 'codigo' as unique ID and 'nombre' for display
                                <option key={curso.codigo} value={curso.codigo}>{curso.nombre} ({curso.codigo})</option>
                            ))}
                        </select>
                        {errorCursos && <p className="error-message">{errorCursos}</p>}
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

export default CrearInclusionForm;