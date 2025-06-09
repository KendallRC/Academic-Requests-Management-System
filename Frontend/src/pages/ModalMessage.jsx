import React, { useState, useEffect } from 'react'; // Added useEffect
import './ModalMessage.css';
import { IoCloseOutline } from "react-icons/io5";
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


const getCurrentPeriodNameModal = () => {
    const month = new Date().getMonth(); // 0-11 (Jan-Dec)
    if (month >= 0 && month <= 4) return "Semestre I"; // Jan to May
    if (month >= 5 && month <= 6) return "Verano";    // June to July
    if (month >= 7 && month <= 11) return "Semestre II"; // Aug to Dec
    return "Semestre I"; // Fallback
};

const ModalMensaje = ({ tipo, mensaje, onClose, onConfirm, data: initialData, onFileUploadResult }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    // Allow modal type 6 & 7 to show even if message is initially empty if images are present
    if (!mensaje && tipo !== 6 && tipo !== 7) return null; 

    const [grupoCurso, setGrupo] = useState('');
    const [cupos, setCupos] = useState('');
    const [dia1, setDia1] = useState('');
    const [horaEntrada1, setEntrada1] = useState('');
    const [horaSalida1, setSalida1] = useState('');

    const [dia2, setDia2] = useState('');
    const [horaEntrada2, setEntrada2] = useState('');
    const [horaSalida2, setSalida2] = useState('');

    // State for period selection within Modal (tipo 4)
    const [selectedPeriodInModal, setSelectedPeriodInModal] = useState(null);
    const [levantamientoDataModal, setLevantamientoDataModal] = useState(null);
    const [inclusionDataModal, setInclusionDataModal] = useState(null);
    const [isLoadingPeriodDataModal, setIsLoadingPeriodDataModal] = useState(false);

    const periodOptionsModal = [
        { label: 'Semestre I', value: 'Semestre I' },
        { label: 'Semestre II', value: 'Semestre II' },
        { label: 'Verano', value: 'Verano' }
    ];

    useEffect(() => {
        // Initialize with current period or from initialData if available and tipo is 4
        if (tipo === 4) {
            const currentPeriodName = getCurrentPeriodNameModal();
            const initialPeriodValue = initialData?.levantamiento?.periodo || initialData?.inclusion?.periodo || currentPeriodName;
            const foundOption = periodOptionsModal.find(option => option.value === initialPeriodValue);
            setSelectedPeriodInModal(foundOption || periodOptionsModal.find(o => o.value === currentPeriodName));

            // Use initialData if no specific period is selected yet in modal,
            // or if the selected period in modal matches the period of initialData
            if (initialData) {
                 if (!selectedPeriodInModal || (foundOption && selectedPeriodInModal.value === foundOption.value)) {
                    setLevantamientoDataModal(initialData.levantamiento);
                    setInclusionDataModal(initialData.inclusion);
                }
            }
        }
    }, [tipo, initialData]); // Rerun if initialData changes for tipo 4


    useEffect(() => {
        if (tipo === 4 && selectedPeriodInModal && selectedPeriodInModal.value) {
            const fetchPeriodDetails = async () => {
                setIsLoadingPeriodDataModal(true);
                let newLevantamientoData = { activo: false };
                let newInclusionData = { activo: false };

                try {
                    const levantamientoResponse = await axios.get(`${API_URL}/recepcion/levantamiento/periodo_recepcion`, {
                        params: { periodo: selectedPeriodInModal.value },
                        withCredentials: true,
                    });
                    console.log("Levantamiento Response:", levantamientoResponse.data);
                    if (levantamientoResponse.data) {
                        const d = levantamientoResponse.data;
                        newLevantamientoData = {
                            anho: d.anho, 
                            periodo: d.periodo,
                            inicio: d.fecha_inicial, 
                            fin: d.fecha_final, 
                            activo: levantamientoResponse.data.estado,
                        };
                    } else if (levantamientoResponse.data === false) {
                        newLevantamientoData = { activo: false, periodo: selectedPeriodInModal.value };
                    }
                } catch (error) {
                    console.error("Error fetching levantamiento period for modal:", error);
                    newLevantamientoData = { activo: false, periodo: selectedPeriodInModal.value, error: true };
                }
                setLevantamientoDataModal(newLevantamientoData);

                try {
                    const inclusionResponse = await axios.get(`${API_URL}/recepcion/inclusion/periodo_recepcion`, {
                        params: { periodo: selectedPeriodInModal.value },
                        withCredentials: true,
                    });
                    console.log("Inclusion Response:", inclusionResponse.data);
                    if (inclusionResponse.data) {
                        const d = inclusionResponse.data;
                        newInclusionData = {
                            anho: d.anho,
                            periodo: d.periodo,
                            inicio: d.fecha_inicial, 
                            fin: d.fecha_final,
                            activo: inclusionResponse.data.estado,
                        };
                    } else if (inclusionResponse.data === false) {
                        newInclusionData = { activo: false, periodo: selectedPeriodInModal.value };
                    }
                } catch (error) {
                    console.error("Error fetching inclusion period for modal:", error);
                    newInclusionData = { activo: false, periodo: selectedPeriodInModal.value, error: true };
                }
                setInclusionDataModal(newInclusionData);

                setIsLoadingPeriodDataModal(false);
            };
            fetchPeriodDetails();
        } else if (tipo === 4) {
            // If no period selected in modal, clear or use initialData (already handled by first useEffect)
            // Or, if you want to clear when the select is cleared:
             if (!selectedPeriodInModal) {
                setLevantamientoDataModal(initialData?.levantamiento || { activo: false });
                setInclusionDataModal(initialData?.inclusion || { activo: false });
             }
        }
    }, [tipo, selectedPeriodInModal, API_URL]);



    // Use modal-specific data for disabled checks when tipo is 4
    const isLevantamientoDisabledModal = tipo === 4 
        && (isLoadingPeriodDataModal || !levantamientoDataModal?.activo )
        
    const isInclusionDisabledModal = tipo === 4
        && (isLoadingPeriodDataModal || !inclusionDataModal?.activo )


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
                            <button className="modal-boton" onClick={onConfirm}>Aceptar</button>
                        </div>
                    )}

                    {tipo === 3 && (
                        <div className="modal-add-curso">
                            <input className="modal-input"
                                type="text"
                                id="grupo"
                                name="grupo"
                                placeholder='Número de grupo'
                                onChange={(e) => setGrupo(e.target.value)}/>
                            <input className="modal-input"
                                type="text"
                                id="grupo"
                                name="grupo"
                                placeholder='Cantidad de cupos'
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
                            <button className="modal-boton" onClick={() => onConfirm({ grupo: grupoCurso, cupos })}>Agregar</button>
                        </div>
                    )}

                    { tipo === 4 && (
                        <div className='modal-select-crear-solicitud'>
                            <div className='progra-periodo modal-period-select-container'>
                                
                                <Select 
                                    className='progra-select'
                                    placeholder="Seleccionar periodo"
                                    options={periodOptionsModal}
                                    value={selectedPeriodInModal}
                                    onChange={(selected) => setSelectedPeriodInModal(selected)}
                                    isClearable={true}
                                />
                            </div>
                            {isLoadingPeriodDataModal && <p className="loading-text">Cargando información del periodo...</p>}
                            <button
                                className={`modal-boton ${isLevantamientoDisabledModal ? 'disabled' : ''}`}
                                onClick={() => {
                                    const year = levantamientoDataModal?.anho;
                                    onConfirm('levantamiento', year, levantamientoDataModal?.periodo);
                                }}
                                disabled={isLevantamientoDisabledModal}
                            >
                                <h3>Levantamiento de requisitos</h3>
                                {!isLoadingPeriodDataModal && levantamientoDataModal && (
                                    levantamientoDataModal.activo ? (
                                        <>
                                            <span className='periodo-state'>ACTIVO</span>
                                            {levantamientoDataModal.inicio && levantamientoDataModal.fin && (
                                                <>
                                                    <span className='date'>Inicio: {new Date(levantamientoDataModal.inicio).toLocaleString()}</span>
                                                    <span className='date'>Fin: {new Date(levantamientoDataModal.fin).toLocaleString()}</span>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <span className='periodo-state'>INACTIVO</span>
                                    )
                                )}
                                 {!isLoadingPeriodDataModal && !levantamientoDataModal && <span className='periodo-state'>Seleccione un periodo</span>}
                            </button>
                            <button
                                className={`modal-boton ${isInclusionDisabledModal ? 'disabled' : ''}`}
                                onClick={() => {
                                    const year = inclusionDataModal?.anho;
                                    onConfirm('inclusion', year, inclusionDataModal?.periodo);
                                }}
                                disabled={isInclusionDisabledModal}
                            >
                                <h3>Inclusión de curso</h3>
                                {!isLoadingPeriodDataModal && inclusionDataModal && (
                                    inclusionDataModal.activo ? (
                                        <>
                                            <span className='periodo-state'>ACTIVO</span>
                                            {inclusionDataModal.inicio && inclusionDataModal.fin && (
                                                <>
                                                <span className='date'>Inicio: {new Date(inclusionDataModal.inicio).toLocaleString()}</span>
                                                <span className='date'>Fin: {new Date(inclusionDataModal.fin).toLocaleString()}</span>
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <span className='periodo-state'>INACTIVO</span>
                                    )
                                )}
                                {!isLoadingPeriodDataModal && !inclusionDataModal && <span className='periodo-state'>Seleccione un periodo</span>}
                            </button>
                        </div>
                    )}
                    {tipo === 5 && (
                        <div className="modal-file">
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
