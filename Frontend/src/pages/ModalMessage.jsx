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

    const isLevantamientoDisabled = data && data.levantamiento && hasDatePassed(data.levantamiento.fin);
    const isInclusionDisabled = data && data.inclusion && hasDatePassed(data.inclusion.fin);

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
                                onClick={() => onConfirm('levantamiento')}
                                disabled={isLevantamientoDisabled}
                            >
                                <h3>Levantamiento de requisitos</h3>
                                {data && data.levantamiento && isLevantamientoDisabled ? (
                                    <span className='periodo-state' >INACTIVO</span>
                                ):(
                                    <span className='periodo-state' >ACTIVO </span>
                                )}
                                <span > Fecha inicio: </span>
                                <span className='date'>{data.levantamiento.inicio}</span>
                                <span > Fecha final: </span>
                                <span className='date'>{data.levantamiento.fin}</span>
                                
                            </button>
                            <button
                                className={`modal-boton ${isInclusionDisabled ? 'disabled' : ''}`}
                                onClick={() => onConfirm('inclusion')}
                                disabled={isInclusionDisabled}
                            >
                                <h3>Inclusión de curso</h3>
                                {(data && data.inclusion && isInclusionDisabled) ?(
                                    <span  className='periodo-state'>INACTIVO</span>
                                 ) : (
                                    <span className='periodo-state'>ACTIVO</span>
                                )}
                                <span > Fecha inicio: </span>
                                <span className='date'>{data.inclusion.inicio}</span>
                                <span > Fecha final: </span>
                                <span className='date'>{data.inclusion.fin}</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModalMensaje;
