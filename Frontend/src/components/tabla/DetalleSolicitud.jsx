import React, { useState, useEffect } from 'react';
import './DetalleSolicitud.css';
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
    const [showChangeStateOverlay, setShowChangeStateOverlay] = useState(false);
    const [newSelectedState, setNewSelectedState] = useState('');

    const [showRejectionReasonModal, setShowRejectionReasonModal] = useState(false);
    const [selectedPredefinedReason, setSelectedPredefinedReason] = useState('');
    const [customRejectionReason, setCustomRejectionReason] = useState('');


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

    const handleConfirmChangeState = () => {
        if (newSelectedState && newSelectedState !== solicitud.estado) {
            if (newSelectedState === "Rechazada") {
                setShowChangeStateOverlay(false); // Close current overlay
                setSelectedPredefinedReason(''); // Reset reason
                setCustomRejectionReason('');
                setShowRejectionReasonModal(true); // Open reason modal
            } else {
                onChangeState(solicitud.id, newSelectedState, ''); // Pass empty reason for non-rejections
                setShowChangeStateOverlay(false);
            }
        } else {
            setShowChangeStateOverlay(false); // Close if state didn't change
        }
    };

    const handleInitiateDirectRejection = () => {
        setSelectedPredefinedReason('');
        setCustomRejectionReason('');
        setShowRejectionReasonModal(true);
    };

    const handleSubmitRejectionWithReason = () => {
        let finalReason = selectedPredefinedReason;
        if (selectedPredefinedReason === "Otro (especificar)") {
            finalReason = customRejectionReason.trim() || "Otro";
        }
        if (!finalReason && selectedPredefinedReason !== "Otro (especificar)") { // Ensure a reason is selected if not "Otro"
            alert("Por favor, seleccione un motivo de rechazo.");
            return;
        }
        if (selectedPredefinedReason === "Otro (especificar)" && !customRejectionReason.trim()){
            alert("Por favor, especifique el motivo en 'Otro'.");
            return;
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
                <p className="detail-carnet">{solicitud.carnet}</p>
            </div>

            {tipoSolicitud === 'inclusion' ? (
                <Tabla
                    data={[solicitud]}
                    renderRow={(item) => (
                        <tr>
                            <td>{item.curso}</td>
                            <td>{item.sede}</td>
                            <td>{item.grupo}</td>
                            <td className="cupos-disponibles">{item.cupos}</td>
                        </tr>
                    )}
                    headers={['Curso', 'Sede', 'Grupo', 'Cupos']}
                />
            ) : (
                <div className="detail-requisito">
                    <p>Curso que desea matricular:</p>
                    <div className="requisito-badge">{solicitud.requisito || 'N/A'}</div>
                </div>
            )}

            <div className="detail-requisito">
                <p>Requiere levantar el requisito:</p>
                <div className="requisito-badge">{solicitud.requisito || 'N/A'}</div>
            </div>


            <textarea
                className="detail-comentario"
                value={solicitud.comentario}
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
                {solicitud.estado === "Rechazada" && solicitud.rejectionReason && (
                        <>
                        <p><strong>Motivo del Rechazo:</strong></p>
                        <p>{solicitud.rejectionReason}</p>
                        </>
                )}
            </div>

            <div className="detail-actions">
                {solicitud.estado === 'Pendiente' ? (
                    <>
                        <button className="btn-aceptar" onClick={() => onChangeState(solicitud.id, "Aprobada", '')}>Aceptar</button>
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
                                <option value="Pendiente">Pendiente</option>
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