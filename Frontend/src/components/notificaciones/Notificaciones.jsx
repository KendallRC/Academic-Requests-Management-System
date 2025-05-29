import React, { useEffect, useRef, useState } from 'react';
import './Notificaciones.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoCloseOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

const Notificaciones = ({ onClose }) => {
    const containerRef = useRef(null);
    const navigate = useNavigate();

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

    // Eliminar una notificación por id
    const eliminarNotificacion = (id, e) => {
        e.stopPropagation(); // Para que no dispare el onClick del li (navegación)
        setNotificaciones(prev => prev.filter(notif => notif.id !== id));
    };

    // Eliminar todas las notificaciones
    const eliminarTodas = () => {
        setNotificaciones([]);
    };


    return (
        <div className='notificaciones-container' ref={containerRef}>
            <div className='notificaciones-header'>
                <h3>Notificaciones</h3>
                <PiTrashSimpleBold
                    className="notificaciones-header-icon"
                    onClick={eliminarTodas}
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
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Notificaciones;