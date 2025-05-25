import React, { useState, useEffect } from 'react';
import './DetalleSolicitud.css';
import Tabla from './Tabla';

const Detail = ({ solicitud, onChangeState, tipoSolicitud }) => {
    const [showChangeStateOverlay, setShowChangeStateOverlay] = useState(false);
    const [newSelectedState, setNewSelectedState] = useState('');

    useEffect(() => {
        // Reset newSelectedState when the solicitud changes or overlay is hidden
        if (solicitud) {
            setNewSelectedState(solicitud.estado);
        }
        if (!showChangeStateOverlay) {
            setNewSelectedState(solicitud ? solicitud.estado : '');
        }
    }, [solicitud, showChangeStateOverlay]);

    if (!solicitud) {
        return <div className="solicitud-detail-section empty">Seleccione una solicitud para ver los detalles.</div>;
    }

    const handleOpenChangeStateOverlay = () => {
        setNewSelectedState(solicitud.estado); // Initialize with current state
        setShowChangeStateOverlay(true);
    };

    const handleCloseChangeStateOverlay = () => {
        setShowChangeStateOverlay(false);
    };



    const handleConfirmChangeState = () => {
        if (newSelectedState && newSelectedState !== solicitud.estado) {
            onChangeState(solicitud.id, newSelectedState);
        }
        setShowChangeStateOverlay(false);
    };

    const getStatusClass = (estado) => {
        if (!estado) return '';
        return `status-text-${estado.toLowerCase().replace(' ', '-')}`;
    };

    return (
        <div className="solicitud-detail-section">
            <div className="detail-header">
                <div>
                    <h3>{solicitud.estudiante}</h3>
                    <p className="detail-carnet">{solicitud.carnet}</p>
                </div>
                {solicitud.estado && (
                    <span className={`detail-status-badge ${getStatusClass(solicitud.estado)}`}>
                        {solicitud.estado}
                    </span>
                )}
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
                <>
                <div className="detail-requisito">
                    <p>Curso que desea matricular:</p>
                    <div className="requisito-badge">{solicitud.requisito}</div>
                </div>
                </>
            )}

            <div className="detail-requisito">
                <p>Requiere levantar el requisito:</p>
                <div className="requisito-badge">{solicitud.requisito}</div>
            </div>

            <textarea
                className="detail-comentario"
                value={solicitud.comentario}
                readOnly
            />

            <div className="detail-actions">
                {solicitud.estado === 'Pendiente' ? (
                    <>
                        <button className="btn-aceptar" onClick={() => onChangeState(solicitud.id, "Aprobada")}>Aceptar</button>
                        <button className="btn-rechazar" onClick={() => onChangeState(solicitud.id, "Rechazada")}>Rechazar</button>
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
                        <div className='overlay-select-estado-actual'>
                            <p>Estado actual: </p>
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
        </div>
    );
};

export default Detail;