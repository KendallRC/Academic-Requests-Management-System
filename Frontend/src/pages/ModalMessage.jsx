import React, { useState } from 'react';
import './ModalMessage.css';
import { IoCloseOutline } from "react-icons/io5";

const ModalMensaje = ({ tipo, mensaje, onClose, onConfirm, data }) => {
    if (!mensaje) return null;

    const [grupoCurso, setGrupo] = useState('');
    const [cupos, setCupos] = useState('');

    const currentDate = new Date();

    // Helper function to check if a date has passed
    const hasDatePassed = (dateString) => {
        if (!dateString) return false; // If no date provided, assume it hasn't passed
        const targetDate = new Date(dateString);
        return currentDate > targetDate;
    };
    // Determine if levantamiento or inclusion periods are disabled
    const isLevantamientoDisabled = data?.levantamiento?.fin ? hasDatePassed(data.levantamiento.fin) : true;
    const isInclusionDisabled = data?.inclusion?.fin ? hasDatePassed(data.inclusion.fin) : true;

    return (
        <div className="modal-overlay">
            <div className={`modal-contenido ${tipo}`}>
                <div className="modal-header">
                    <p className="modal-titulo">{mensaje}</p>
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
                            <button className="modal-boton" onClick={() => onConfirm({ grupo: grupoCurso, cupos })}>Agregar</button>
                        </div>
                    )}

                    { tipo === 4 && (
                        <div className='modal-select-crear-solicitud'>
                            <button
                                className={`modal-boton ${isLevantamientoDisabled ? 'disabled' : ''}`}
                                onClick={() => {
                                    const year = data?.levantamiento?.fin
                                        ? new Date(data.levantamiento.fin).getFullYear()
                                        : undefined;
                                    onConfirm('levantamiento', year, data?.levantamiento?.periodo);
                                }}
                                disabled={isLevantamientoDisabled}
                            >
                                <h3>Levantamiento de requisitos</h3>
                                {isLevantamientoDisabled || !data?.levantamiento ? (
                                    <span className='periodo-state'>INACTIVO</span>
                                ) : (
                                    <>
                                        <span className='periodo-state'>ACTIVO</span>
                                        <span> Periodo: </span>
                                        <span className='date'>{data?.levantamiento?.inicio}</span>
                                        <span> Año: </span>
                                        <span className='date'>{data?.levantamiento?.fin}</span>
                                    </>
                                )}
                            </button>
                            <button
                                className={`modal-boton ${isInclusionDisabled ? 'disabled' : ''}`}
                                onClick={() => {
                                    const year = data?.inclusion?.fin
                                        ? new Date(data.inclusion.fin).getFullYear()
                                        : undefined;
                                    onConfirm('inclusion', year, data?.inclusion?.periodo);
                                }}
                                disabled={isInclusionDisabled}
                            >
                                <h3>Inclusión de curso</h3>
                                {isInclusionDisabled || !data?.inclusion ? (
                                    <span className='periodo-state'>INACTIVO</span>
                                ) : (
                                    <>
                                        <span className='periodo-state'>ACTIVO</span>
                                        <span> Fecha inicio: </span>
                                        <span className='date'>{data?.inclusion?.inicio}</span>
                                        <span> Fecha final: </span>
                                        <span className='date'>{data?.inclusion?.fin}</span>
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModalMensaje;
