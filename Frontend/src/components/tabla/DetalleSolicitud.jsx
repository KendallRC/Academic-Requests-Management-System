import React, { useState, useEffect } from 'react';
import './DetalleSolicitud.css';
import axios from 'axios';
import Tabla from './Tabla';

const REJECTION_REASONS = [
    "Cupos insuficientes en el curso solicitado.",
    "No cumple con los requisitos académicos previos.",
    "Documentación presentada incompleta o incorrecta.",
    "Solicitud fuera de plazo.",
    "Información del estudiante no coincide.",
    "Otro (especificar)"
];

const Detail = ({ solicitud, onChangeState, tipoSolicitud }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [showChangeStateOverlay, setShowChangeStateOverlay] = useState(false);
    const [newSelectedState, setNewSelectedState] = useState('');

    const [showRejectionReasonModal, setShowRejectionReasonModal] = useState(false);
    const [selectedPredefinedReason, setSelectedPredefinedReason] = useState('');
    const [customRejectionReason, setCustomRejectionReason] = useState('');
    const [modalMensaje, setModalMensaje] = useState('');

    useEffect(() => {

        if (solicitud) {
            setNewSelectedState(solicitud.estado);
        }
        if (!showChangeStateOverlay) {
            setNewSelectedState(solicitud ? solicitud.estado : '');
        }
        // Reset reason modal if solicitud changes
        if (!showRejectionReasonModal) {
            setSelectedPredefinedReason('');
            setCustomRejectionReason('');
        }
    }, [solicitud, showChangeStateOverlay, showRejectionReasonModal]);

    if (!solicitud) {
        return <div className="solicitud-detail-section empty">Seleccione una solicitud para ver los detalles.</div>;
    }

    const handleOpenChangeStateOverlay = () => {
        setNewSelectedState(solicitud.estado);
        setShowChangeStateOverlay(true);
    };

    const handleCloseChangeStateOverlay = () => {
        setShowChangeStateOverlay(false);
    };

    const handleAcceptRequest = async () => {

        try {
            if (tipoSolicitud == "inclusion"){

                await axios.post(`${API_URL}/solicitudes/inclusion/aprobar`, 
                    {
                        id: solicitud.id

                    }, 
                    {
                        withCredentials: true
                    }
                )

                setModalMensaje('Curso guardado exitosamente.');
                setIsSaved(true);

            }

            else{

                await axios.post(`${API_URL}/solicitudes/levantamiento/aprobar`, 
                    {
                        id: solicitud.id
                        
                    }, 
                    {
                        withCredentials: true
                    }
                );

                setModalMensaje('Curso guardado exitosamente.');
                setIsSaved(true);
            }


        } catch (err) {
            const mensaje = err.response?.data?.message || 'Error al guardar el curso.';
            setModalMensaje(mensaje);
        }

        onChangeState(solicitud.id, "Aprobada", ''); 
        setShowChangeStateOverlay(false);
        
    };

    const handleConfirmChangeState = async () => {
        if (newSelectedState && newSelectedState !== solicitud.estado) {
            if (newSelectedState === "Rechazada") {
                setShowChangeStateOverlay(false); // Close current overlay
                setSelectedPredefinedReason(''); // Reset reason
                setCustomRejectionReason('');
                setShowRejectionReasonModal(true); // Open reason modal
            } else {

                console.log(solicitud.curso_matricular, solicitud.carne, solicitud.numero_grupo,
                    solicitud.periodo, solicitud.anho)
                
                try {

                    if (tipoSolicitud == "inclusion"){

                        await axios.post(`${API_URL}/solicitudes/inclusion/aprobar`, 
                            {
                                id: solicitud.id

                            }, 
                            {
                                withCredentials: true
                            }
                        )

                        setModalMensaje('Curso guardado exitosamente.');
                        setIsSaved(true);

                    }

                    else{

                        await axios.post(`${API_URL}/solicitudes/levantamiento/aprobar`, 
                            {
                                id: solicitud.id
                                
                            }, 
                            {
                                withCredentials: true
                            }
                        );

                        setModalMensaje('Curso guardado exitosamente.');
                        setIsSaved(true);
                    }


                } catch (err) {
                    const mensaje = err.response?.data?.message || 'Error al guardar el curso.';
                    setModalMensaje(mensaje);
                }

                onChangeState(solicitud.id, newSelectedState, ''); 
                setShowChangeStateOverlay(false);
            }
        } 
    };

    const handleInitiateDirectRejection = () => {
        setSelectedPredefinedReason('');
        setCustomRejectionReason('');
        setShowRejectionReasonModal(true);
    };

    const handleSubmitRejectionWithReason = async () => {
        let finalReason = selectedPredefinedReason;
        if (selectedPredefinedReason === "Otro (especificar)") {
            finalReason = customRejectionReason.trim() || "Otro";
        }

        try {

            if (tipoSolicitud == "inclusion"){

                await axios.post(`${API_URL}/solicitudes/inclusion/rechazar`, 
                    {
                        id: solicitud.id,
                        retroalimentacion: finalReason

                    }, 
                    {
                        withCredentials: true
                    }
                )

                setModalMensaje('Curso guardado exitosamente.');
                setIsSaved(true);

            }

            else{

                await axios.post(`${API_URL}/solicitudes/levantamiento/rechazar`, 
                    {
                        id: solicitud.id,
                        retroalimentacion: finalReason
                        
                    }, 
                    {
                        withCredentials: true
                    }
                );

                setModalMensaje('Curso guardado exitosamente.');
                setIsSaved(true);
            }


        } catch (err) {
            const mensaje = err.response?.data?.message || 'Error al guardar el curso.';
            setModalMensaje(mensaje);
        }


        onChangeState(solicitud.id, "Rechazada", finalReason);
        setShowRejectionReasonModal(false);
        setSelectedPredefinedReason('');
        setCustomRejectionReason('');
    };


    const getStatusClass = (estado) => {
        if (!estado) return '';
        return `status-text-${estado.toLowerCase().replace(' ', '-')}`;
    };

    return (
        <div className="solicitud-detail-section">
            <div className="detail-header">
                <h3>{solicitud.estudiante}</h3>
                <p className="detail-carne">{solicitud.carne}</p>
            </div>

            {tipoSolicitud === 'inclusion' ? (
                <Tabla
                    data={[solicitud]}
                    renderRow={(item) => (
                        <tr>
                            <td>{item.curso_matricular}</td>
                            <td>{item.sede}</td>
                            <td>{item.numero_grupo}</td>
                            <td className="cupos-disponibles">{item.cupos}</td>
                        </tr>
                    )}
                    headers={['Curso', 'Sede', 'Grupo', 'Cupos']}
                />
            ) : (
                <div className="detail-requisito">
                    <p>Curso que desea matricular:</p>
                    <div className="requisito-badge">{solicitud.curso_matricular || 'N/A'}</div>
                </div>
            )}

            <div className="detail-requisito">
                <p>Requiere levantar el requisito:</p>
                <div className="requisito-badge">{solicitud.curso_levantar || 'N/A'}</div>
            </div>


            <textarea
                className="detail-comentario"
                value={solicitud.situacion_especial}
                readOnly
            />
            <div 
                className={`detail-status-box ${solicitud.estado === "Rechazada" ?  "rejected" : `${solicitud.estado === "Aprobada" ? "approved" : "pending"}`}`}
            >    
                {solicitud.estado && (
                    <span className={`detail-status-badge ${getStatusClass(solicitud.estado)}`}>
                        {solicitud.estado}
                    </span>
                )}
                {solicitud.estado === "Rechazada" && solicitud.retroalimentacion && (
                        <>
                        {/* <p><strong>Motivo del Rechazo:</strong></p> */}
                        <p>{solicitud.retroalimentacion}</p>
                        </>
                )}
            </div>

            <div className="detail-actions">
                {solicitud.estado === 'Pendiente' ? (
                    <>
                        <button className="btn-aceptar" onClick={handleAcceptRequest}>Aceptar</button>
                        <button className="btn-rechazar" onClick={handleInitiateDirectRejection}>Rechazar</button>
                    </>
                ) : (
                    <button className="btn-cambiar-estado" onClick={handleOpenChangeStateOverlay}>
                        Cambiar estado
                    </button>
                )}
            </div>

            {showChangeStateOverlay && (
                <div className="overlay">
                    <div className="overlay-content">
                        <h3>Cambiar estado de la solicitud</h3>
                        <p>Estudiante: {solicitud.estudiante}</p>
                        <div className='overlay-estado-actual'>
                            <p>Estado actual:</p>
                             <div 
                                className={`detail-status-box ${solicitud.estado === "Rechazada" ?  "rejected" : `${solicitud.estado === "Aprobada" ? "approved" : "pending"}`}`}
                            >  
                                <p>{solicitud.estado}</p>
                            </div>
                        </div>
                        <div className='overlay-estado-actual'>
                            <p>Nuevo estado:</p>
                            <select
                                value={newSelectedState}
                                onChange={(e) => setNewSelectedState(e.target.value)}
                                className="status-select-overlay"
                            >
                                <option value="Aprobada">Aprobada</option>
                                <option value="Rechazada">Rechazada</option>
                            </select>
                        </div>
                        <div className="overlay-buttons">
                            <button className="btn-rechazar" onClick={handleCloseChangeStateOverlay}>Cancelar</button>
                            <button className="btn-aceptar" onClick={handleConfirmChangeState}>Confirmar</button>
                        </div>
                    </div>
                </div>
            )}

            {showRejectionReasonModal && (
                <div className="overlay">
                    <div className="overlay-content">
                        <h3>Motivo del Rechazo</h3>
                        <p>Solicitud de: {solicitud.estudiante}</p>
                        <div className="form-group-reason">
                            <label htmlFor="predefinedReason">Seleccione un motivo:</label>
                            <select
                                id="predefinedReason"
                                className="status-select-overlay"
                                value={selectedPredefinedReason}
                                onChange={(e) => setSelectedPredefinedReason(e.target.value)}
                            >
                                <option value="">-- Seleccione --</option>
                                {REJECTION_REASONS.map(reason => (
                                    <option key={reason} value={reason}>{reason}</option>
                                ))}
                            </select>
                        </div>
                        {selectedPredefinedReason === "Otro (especificar)" && (
                            <div className="form-group-reason">
                                <label htmlFor="customReason">Especifique el motivo:</label>
                                <textarea
                                    id="customReason"
                                    className="detail-comentario"
                                    rows="3"
                                    value={customRejectionReason}
                                    onChange={(e) => setCustomRejectionReason(e.target.value)}
                                />
                            </div>
                        )}
                        <div className="overlay-buttons">
                            <button className="btn-rechazar" onClick={() => setShowRejectionReasonModal(false)}>Cancelar</button>
                            <button className="btn-aceptar" onClick={handleSubmitRejectionWithReason}>Confirmar Rechazo</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Detail;