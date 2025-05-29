import React, { useEffect, useRef, useState } from 'react';
import './Notificaciones.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoCloseOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import ModalMessage from '../../pages/ModalMessage';

const Notificaciones = ({ onClose }) => {
    const containerRef = useRef(null);
    const navigate = useNavigate();

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                onClose(); // Cierra si se da clic afuera
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    const [notificaciones, setNotificaciones] = useState([
        { id: 1, tipo: 'inclusion', texto: 'Solicitud de inclusión, curso PI3206', fecha: '22-04-2024 07:33AM' },
        { id: 2, tipo: 'levantamiento', texto: 'Levantamiento de datos, proyecto XYZ', fecha: '20-04-2024 10:00AM' },
        { id: 3, tipo: 'anteproyecto', texto: 'Anteproyecto aprobado', fecha: '18-04-2024 09:15AM' },
        { id: 4, tipo: 'anteproyecto', texto: 'Anteproyecto aprobado', fecha: '18-04-2024 09:15AM' }
    ]);

    const handleClickNotification = (tipo) => {
        switch(tipo) {
            case 'inclusion':
                navigate('/inclusion');
                break;
            case 'levantamiento':
                navigate('/levantamiento');
                break;
            case 'anteproyecto':
                navigate('/anteproyectos');
                break;
            default:
                break;
        }
        onClose();
    };
    const [eliminadas, setEliminadas] = useState([]);

    // Eliminar una notificación por id
    const eliminarNotificacion = (id, e) => {
        e.stopPropagation();
        setEliminadas(prev => [...prev, id]);

        setTimeout(() => {
            setNotificaciones(prev => prev.filter(notif => notif.id !== id));
            setEliminadas(prev => prev.filter(elimId => elimId !== id));
        }, 1000);
    };

    // Eliminar todas las notificaciones
    const eliminarTodas = async () => {
        setModalTipo(1);
        setModalMensaje('Todas las notificaciones fueron eliminadas.');
        setNotificaciones([]);
    };

    const eliminarTodasClick = async () => {
        if (notificaciones.length>0){
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar todas las notificaciones?');
        } else {
            setModalTipo(1);
            setModalMensaje('No hay notificaciones para eliminar.');
        }
    };


    return (
        <div className='notificaciones-container' ref={containerRef}>
            <div className='notificaciones-header'>
                <h3>Notificaciones</h3>
                <PiTrashSimpleBold
                    className="notificaciones-header-icon"
                    onClick={eliminarTodasClick}
                    style={{ cursor: 'pointer' }}
                    title="Eliminar todas las notificaciones"
                />
            </div>
            <div className='notificaciones-data'>
                <ul>
                    {notificaciones.length === 0 ? (
                        <li className="empty-notification">
                            No hay notificaciones.
                        </li>
                    ) : (
                        notificaciones.map(({ id, tipo, texto, fecha }) => (
                            <li
                                key={id}
                                onClick={() => handleClickNotification(tipo)}
                                style={{ cursor: 'pointer' }}
                            >
                                {eliminadas.includes(id) ? (
                                    <div className="empty-notification">
                                        Notificación eliminada
                                    </div>
                                ) : (
                                    <div className='notify-data'>
                                        <div className='notify-data-title'>
                                            <p>{texto}</p>
                                            <IoCloseOutline
                                                className="notificaciones-data-icon"
                                                onClick={(e) => eliminarNotificacion(id, e)}
                                                title="Eliminar esta notificación"
                                            />
                                        </div>
                                        <div className='notify-data-subtitle'>
                                            <p>{fecha}</p>
                                        </div>
                                    </div>
                                )}
                            </li>
                        ))
                    )}
                </ul>
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => setModalMensaje('')}
                onConfirm={async () => {await eliminarTodas();}}
                customClass="modal-notificaciones"
            />
        </div>
    );
};

export default Notificaciones;