import React, { useState, useEffect } from 'react'; // Added useEffect
import './ModalMessage.css';
import { IoCloseOutline } from "react-icons/io5";
// Select import might still be needed if tipo 3 uses it, otherwise it can be removed if not used elsewhere.
// For now, assuming it might be used by other modal types or parts of this file.
import Select from 'react-select'; 
import { FaDownload } from "react-icons/fa";
import axios from 'axios';
import image3 from './../assets/image_3.png';
import image4 from '../assets/image_4.png';
import image5 from '../assets/image_5.png';
import image6 from '../assets/image_6.png';
import image7 from '../assets/image_7.png';
import inclusion_img1 from '../assets/inclusion_ayuda_1.png';
import inclusion_img2 from '../assets/inclusion_ayuda_2.png';
import inclusion_img3 from '../assets/inclusion_ayuda_3.png';
import inclusion_img4 from '../assets/inclusion_ayuda_4.png';
import inclusion_img5 from '../assets/inclusion_ayuda_5.png';
import inclusion_img6 from '../assets/inclusion_ayuda_6.png';

const ModalMensaje = ({ tipo, mensaje, onClose, onConfirm, data: initialData, onFileUploadResult }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    // Allow modal type 6 & 7 to show even if message is initially empty if images are present
    if (!mensaje && tipo !== 6 && tipo !== 7) return null; 

    const [grupoCurso, setGrupo] = useState('');
    const [grupo, setGrupoID] = useState('');
    const [cupos, setCupos] = useState('');
    const [dia1, setDia1] = useState(null);
    const [horaEntrada1, setEntrada1] = useState(null);
    const [horaSalida1, setSalida1] = useState(null);

    const [dia2, setDia2] = useState(null);
    const [horaEntrada2, setEntrada2] = useState(null);
    const [horaSalida2, setSalida2] = useState(null);

    const [levantamientoDataModal, setLevantamientoDataModal] = useState(null);
    const [inclusionDataModal, setInclusionDataModal] = useState(null);
    const [isLoadingPeriodDataModal, setIsLoadingPeriodDataModal] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // This effect was for initializing selectedPeriodInModal based on initialData or current period.
        // Since selectedPeriodInModal is removed for tipo 4, this effect might need adjustment
        // or removal if its only purpose was for that.
        // For now, we'll assume initialData might still be relevant for displaying initial state
        // before the fetch completes, or if the fetch is only for active periods.
        if (tipo === 4 && initialData) {
            // If initialData is passed, it might represent the general context,
            // but the button's active state will be determined by the fetch.
            // We can set them here, and the next useEffect will override with live data
            setLevantamientoDataModal(initialData.levantamiento || { activo: false });
            setInclusionDataModal(initialData.inclusion || { activo: false });
        }
        if (tipo == 3 && initialData){
            setGrupoID (initialData.numero);
            setGrupo (initialData.numero);
            setCupos (initialData.cupos);
            setDia1 (dias.find(d => d.value === initialData.horarios[0].dia));
            setEntrada1(horasEntrada.find(d => d.value === (initialData.horarios[0].hora_entrada ?? initialData.horarios[0].horaEntrada)));
            setSalida1(horasEntrada.find(d => d.value === (initialData.horarios[0].hora_salida ?? initialData.horarios[0].horaSalida)));
            if (initialData.horarios.length > 1) {
                setDia2(dias.find(d => d.value === initialData.horarios[1].dia));
                setEntrada2(horasEntrada.find(d => d.value === (initialData.horarios[1].hora_entrada ?? initialData.horarios[1].horaEntrada)));
                setSalida2(horasEntrada.find(d => d.value === (initialData.horarios[1].hora_salida ?? initialData.horarios[1].horaSalida)));
            }
        }
    }, [tipo, initialData]);


    useEffect(() => {
        if (tipo === 4) {
            const fetchActivePeriods = async () => {
                setIsLoadingPeriodDataModal(true);
                let newLevantamientoData = { activo: false }; // Default to inactive
                let newInclusionData = { activo: false }; // Default to inactive

                try {
                    const response = await axios.get(`${API_URL}/recepcion/get_periodos_recepcion_activos`, {
                        withCredentials: true,
                    });
                    
                    const { periodo_levantamiento: globalActiveLevantamiento, periodo_inclusion: globalActiveInclusion } = response.data;
                    console.log("Fetched Global Active Levantamiento:", globalActiveLevantamiento);
                    console.log("Fetched Global Active Inclusion:", globalActiveInclusion);
                    console.log("response.data:", response.data);
                    // Process Levantamiento
                    if (globalActiveLevantamiento && globalActiveLevantamiento.estado === true) {
                        newLevantamientoData = {
                            anho: globalActiveLevantamiento.anho,
                            periodo: globalActiveLevantamiento.periodo,
                            inicio: globalActiveLevantamiento.fecha_inicial, // Corrected key
                            fin: globalActiveLevantamiento.fecha_final,       // Corrected key
                            activo: true,
                        };
                    } else {
                        // If null or estado is false, it's inactive
                        newLevantamientoData = { 
                            activo: false, 
                            periodo: globalActiveLevantamiento?.periodo, // Show period name if available
                            anho: globalActiveLevantamiento?.anho 
                        };
                    }

                    // Process Inclusion
                    if (globalActiveInclusion && globalActiveInclusion.estado === true) {
                        newInclusionData = {
                            anho: globalActiveInclusion.anho,
                            periodo: globalActiveInclusion.periodo,
                            inicio: globalActiveInclusion.fecha_inicial, // Corrected key
                            fin: globalActiveInclusion.fecha_final,       // Corrected key
                            activo: true,
                        };
                    } else {
                        // If null or estado is false, it's inactive
                        newInclusionData = { 
                            activo: false, 
                            periodo: globalActiveInclusion?.periodo, // Show period name if available
                            anho: globalActiveInclusion?.anho
                        };
                    }

                } catch (error) {
                    console.error("Error fetching global active periods for modal:", error);
                    newLevantamientoData = { activo: false, error: true };
                    newInclusionData = { activo: false, error: true };
                }
                
                setLevantamientoDataModal(newLevantamientoData);
                setInclusionDataModal(newInclusionData);
                setIsLoadingPeriodDataModal(false);
            };

            fetchActivePeriods();
        }
    }, [tipo, API_URL]); // Dependencies for this effect: only tipo and API_URL

    const [isDragging, setIsDragging] = useState(false);

    const [mensajeDropFile, setMensajeDropFile] = useState ('Arrastre y suelte el archivo con la información de los estudiantes que desea agregar o eliminar')
    const [isFileError, setIsFileError] = useState(false);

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


    const handleFileUpload = async (file) => {
        const validTypes = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

        if (!validTypes.includes(file.type)) {
            setMensajeDropFile("El archivo debe estar en formato Excel (.xls o .xlsx)");
            setIsFileError(true);
            return;
        }
        try {
            setIsLoading (true);
            const formData = new FormData();
            formData.append('archivo', file);

            await axios.post(`${API_URL}/usuarios/usuarios_excel`, formData, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            setIsFileError(false);
            onFileUploadResult?.({ success: true });

        } catch (error) {
            console.log(error);
            setMensajeDropFile("Error al procesar el archivo archivo excel, debe contener las columnas: Carne, Nombre, Apellido y Email.");
            setIsFileError(true);
        } finally {
            setIsLoading (false);
        }
    };

    const dias = [
        { label: 'Lunes', value: 'Lunes' },
        { label: 'Martes', value: 'Martes' },
        { label: 'Miércoles', value: 'Miércoles' },
        { label: 'Jueves', value: 'Jueves' },
        { label: 'Viernes', value: 'Viernes' },
        { label: 'Sábado', value: 'Sábado' }
    ];

    const generarHoras = () => {
        const horas = [];
        let hora = 7;
        let minuto = 30;

        while (hora < 21 || (hora === 21 && minuto === 0)) {
            const hh = hora.toString().padStart(2, '0');
            const mm = minuto.toString().padStart(2, '0');
            const timeStr = `${hh}:${mm}`;
            horas.push({ label: timeStr, value: timeStr });

            minuto += 10;
            if (minuto >= 60) {
                minuto = 0;
                hora++;
            }
        }
        return horas;
    };
    const horasEntrada = generarHoras();
    const horasSalida1 = horasEntrada.filter(
        (hora) => horaEntrada1 && hora.value > horaEntrada1.value
    );
    const horasSalida2 = horasEntrada.filter(
        (hora) => horaEntrada2 && hora.value > horaEntrada2.value
    );

    const getValue = (selectObj) => selectObj ? selectObj.value : null;

    return (
        <div className={`modal-overlay ${isDragging ? 'dragging' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
        >
            <div className={`modal-contenido tipo-${tipo}`}>
                <div className="modal-header">
                    <p className="modal-titulo" style={{ whiteSpace: 'pre-line' }}>{mensaje}</p>
                    <IoCloseOutline className="modal-close-icon" onClick={onClose} />
                </div>
                <div className="modal-body">
                    {tipo === 2 && (
                        <div className="modal-botones">
                            <button className="modal-boton-cancel" onClick={onClose}>Cancelar</button>
                            {/* Ensure onConfirm for tipo 2 is called correctly, e.g., if it expects no arguments */}
                            <button className="modal-boton" onClick={() => onConfirm()}>Aceptar</button>
                        </div>
                    )}

                    {tipo === 3 && (
                        <div className="modal-add-curso">
                            <input className="modal-input"
                                type="text"
                                id="grupo"
                                name="grupo"
                                placeholder='Número de grupo'
                                value={grupoCurso}
                                disabled={!!grupo}
                                onChange={(e) => setGrupo(e.target.value)}/>
                            <input className="modal-input"
                                type="text"
                                id="grupo"
                                name="grupo"
                                placeholder='Cantidad de cupos'
                                value={cupos}
                                onChange={(e) => setCupos(e.target.value)}/>
                            <p className="modal-texto">Seleccione el horario del grupo</p>
                            <div className='modal-horizontal'>
                                <Select className='progra-select'
                                    placeholder="Dia 1"
                                    options={dias}
                                    closeMenuOnSelect={true}
                                    value={dia1}
                                    onChange={(selected)=>setDia1(selected)}
                                />
                                <Select className='progra-select'
                                    placeholder="Hora de entrada"
                                    options={horasEntrada}
                                    closeMenuOnSelect={true}
                                    value={horaEntrada1}
                                    onChange={(selected)=>setEntrada1(selected)}
                                />
                                <Select className='progra-select'
                                    placeholder="Hora de salida"
                                    options={horasSalida1}
                                    closeMenuOnSelect={true}
                                    value={horaSalida1}
                                    onChange={(selected)=>setSalida1(selected)}
                                />
                            </div>
                            <div className='modal-horizontal'>
                                <Select className='progra-select'
                                    placeholder="Dia 2"
                                    options={dias}
                                    closeMenuOnSelect={true}
                                    value={dia2}
                                    onChange={(selected)=>setDia2(selected)}
                                />
                                <Select className='progra-select'
                                    placeholder="Hora de entrada"
                                    options={horasEntrada}
                                    closeMenuOnSelect={true}
                                    value={horaEntrada2}
                                    onChange={(selected)=>setEntrada2(selected)}
                                />
                                <Select className='progra-select'
                                    placeholder="Hora de salida"
                                    options={horasSalida2}
                                    closeMenuOnSelect={true}
                                    value={horaSalida2}
                                    onChange={(selected)=>setSalida2(selected)}
                                />
                            </div>
                            <button className="modal-boton"
                                    onClick={() => onConfirm({
                                        grupo: grupoCurso,
                                        cupos,
                                        dia1: getValue(dia1),
                                        horaEntrada1: getValue(horaEntrada1),
                                        horaSalida1: getValue(horaSalida1),
                                        dia2: getValue(dia2),
                                        horaEntrada2: getValue(horaEntrada2),
                                        horaSalida2: getValue(horaSalida2),
                                    })}
                                    >{initialData ? 'Guardar cambios' : 'Agregar'}</button>
                        </div>
                    )}

                    { tipo === 4 && (
                        <div className='modal-select-crear-solicitud'>
                            {/* The Select component for period is removed here */}
                            {isLoadingPeriodDataModal && <p className="loading-text">Cargando información de periodos activos...</p>}
                            
                            {/* Levantamiento de Requisitos Button */}
                            {!isLoadingPeriodDataModal && levantamientoDataModal && (
                                <button
                                    className={`modal-boton ${!levantamientoDataModal.activo ? 'disabled' : ''}`}
                                    onClick={() => {
                                        if (levantamientoDataModal.activo) {
                                            onConfirm('levantamiento', levantamientoDataModal.anho, levantamientoDataModal.periodo);
                                        }
                                    }}
                                    disabled={!levantamientoDataModal.activo}
                                >
                                    <h3>Levantamiento de requisitos</h3>
                                    {levantamientoDataModal.activo ? (
                                        <>
                                            <span className='periodo-state'>ACTIVO</span>
                                            <span className='periodo-details'>Periodo: {levantamientoDataModal.periodo} ({levantamientoDataModal.anho})</span>
                                            {levantamientoDataModal.inicio && levantamientoDataModal.fin && (
                                                <>
                                                    <span className='date'>Inicio: {new Date(levantamientoDataModal.inicio).toLocaleString()}</span>
                                                    <span className='date'>Fin: {new Date(levantamientoDataModal.fin).toLocaleString()}</span>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <span className='periodo-state'>INACTIVO</span>
                                            {levantamientoDataModal.periodo && (
                                                <span className='periodo-details'>
                                                    Periodo configurado: {levantamientoDataModal.periodo} ({levantamientoDataModal.anho || 'Año no especificado'})
                                                </span>
                                            )}
                                        </>
                                    )}
                                </button>
                            )}
                            {!isLoadingPeriodDataModal && !levantamientoDataModal && (
                                 <button className='modal-boton disabled'>
                                     <h3>Levantamiento de requisitos</h3>
                                     <span className='periodo-state'>No disponible</span>
                                 </button>
                            )}

                            {/* Inclusión de Curso Button */}
                            {!isLoadingPeriodDataModal && inclusionDataModal && (
                                <button
                                    className={`modal-boton ${!inclusionDataModal.activo ? 'disabled' : ''}`}
                                    onClick={() => {
                                        if (inclusionDataModal.activo) {
                                            onConfirm('inclusion', inclusionDataModal.anho, inclusionDataModal.periodo);
                                        }
                                    }}
                                    disabled={!inclusionDataModal.activo}
                                >
                                    <h3>Inclusión de curso</h3>
                                    {inclusionDataModal.activo ? (
                                        <>
                                            <span className='periodo-state'>ACTIVO</span>
                                            <span className='periodo-details'>Periodo: {inclusionDataModal.periodo} ({inclusionDataModal.anho})</span>
                                            {inclusionDataModal.inicio && inclusionDataModal.fin && (
                                                <>
                                                <span className='date'>Inicio: {new Date(inclusionDataModal.inicio).toLocaleString()}</span>
                                                <span className='date'>Fin: {new Date(inclusionDataModal.fin).toLocaleString()}</span>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <span className='periodo-state'>INACTIVO</span>
                                            {inclusionDataModal.periodo && (
                                                <span className='periodo-details'>
                                                    Periodo configurado: {inclusionDataModal.periodo} ({inclusionDataModal.anho || 'Año no especificado'})
                                                </span>
                                            )}
                                        </>
                                    )}
                                </button>
                            )}
                            {!isLoadingPeriodDataModal && !inclusionDataModal && (
                                <button className='modal-boton disabled'>
                                    <h3>Inclusión de curso</h3>
                                    <span className='periodo-state'>No disponible</span>
                                </button>
                            )}
                        </div>
                    )}

                    {tipo === 5 && (
                        <div className="modal-file">
                            {isLoading && (
                                <div className="loading-overlay">
                                    <div className="loading-spinner"></div>
                                </div>
                            )}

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
                            <p className={`anteproyecto-upload-text ${isFileError ? 'error-text' : ''}`}>{mensajeDropFile}</p>
                        </div>
                    )}
                    
                    {tipo === 6 && (
                        <div className="modal-ayuda">
                            <div className="modal-ayuda-paso-horizontal">
                                <div className="modal-ayuda-paso">
                                    <p className="modal-texto">1. Ingrese al TEC Digital</p>
                                    <img src={image3} alt="Ayuda Visual" classname='modal-paso-ayuda-image' />
                                </div>
                                <div className="modal-ayuda-paso">
                                    <p className="modal-texto">2. Seleccione Expediente Estudiantil</p>
                                    <img src={image4} alt="Ayuda Visual" classname='modal-paso-ayuda-image' />
                                </div>
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">3. Seleccione Historial Académico</p>
                                <img src={image5} alt="Ayuda Visual" classname='modal-paso-ayuda-image' />
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">4. Seleccione Registro de Notas</p>
                                <img src={image6} alt="Ayuda Visual" classname='modal-paso-ayuda-image' />
                            </div>
                            <div className="modal-ayuda-paso-horizontal">
                                <p className="modal-texto">5. Seleccione Descargar PDF en la esquina inferior derecho</p>
                                <img src={image7} alt="Ayuda Visual" classname='modal-paso-ayuda-image' />
                            </div>
                        </div>
                    )}
                    
                    {tipo === 7 && (
                        <div className="modal-ayuda">
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">1. En el sistema de matricula del TEC, seleccione el último periodo de matricula semestral.  </p>
                                <img src={inclusion_img1} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">2. Seleccione la opción de “Mi informe”</p>
                                <img src={inclusion_img2} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">3. Una vez que tenga el informe de matricula en pantalla, presione el boton de “Enviar.</p>
                                <img src={inclusion_img3} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">4. Va llegar un correo electrónico a su cuenta @estudiantec con el informe de matricula, para obtener el informe de matricula se puede imprimir presionando los tres punto en la esquina superior derecha. </p>
                                <img src={inclusion_img4} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <img src={inclusion_img5} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <img src={inclusion_img6} alt="Ayuda Visual" />
                            </div>
                            <div className="modal-ayuda-paso">
                                <p className="modal-texto">5. Una vez que se descargue el archivo, vuelva a la pagina con el formulario con su inclusión y cargue el archivo descargado. </p>
                            </div>
                        </div>
                    )}
                    
                    {tipo === 9 && ( // New: Report format selection
                        <div className="modal-botones modal-botones-report-format"> {/* Added specific class for styling */}
                            <button className="modal-boton" onClick={() => { onConfirm('pdf'); }}>PDF</button>
                            <button className="modal-boton" onClick={() => { onConfirm('excel'); }}>Excel</button>
                        </div>
                    )}

                    {isDragging && (
                    <div className="drag-overlay">
                        <p className="overlay-text">Suelte su archivo aquí</p>
                    </div>
                )}
                </div>
            </div>
        </div>
    );
};

export default ModalMensaje;
