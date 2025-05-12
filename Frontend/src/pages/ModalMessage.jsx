import React from 'react';
import './ModalMessage.css';
import { IoCloseOutline } from "react-icons/io5";

const ModalMensaje = ({ tipo, mensaje, onClose, onConfirm  }) => {
    if (!mensaje) return null;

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
                </div>
            </div>
        </div>
    );
};

export default ModalMensaje;
