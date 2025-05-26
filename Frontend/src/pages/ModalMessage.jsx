import React, { useState } from 'react';
import './ModalMessage.css';
import { IoCloseOutline } from "react-icons/io5";

const ModalMensaje = ({ tipo, mensaje, onClose, onConfirm  }) => {
    if (!mensaje) return null;

    const [grupoCurso, setGrupo] = useState('');
    const [cupos, setCupos] = useState('');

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
                </div>
            </div>
        </div>
    );
};

export default ModalMensaje;
