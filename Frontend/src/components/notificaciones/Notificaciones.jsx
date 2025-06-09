import React, { useEffect, useRef, useState } from 'react';
import './Notificaciones.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoCloseOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import ModalMessage from '../../pages/ModalMessage';
import axios from 'axios';

const Notificaciones = ({ onClose, notificationIconRef }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const containerRef = useRef(null);
    const navigate = useNavigate();

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const [notificaciones, setNotificaciones] = useState([]);
    const [eliminadas, setEliminadas] = useState([]);

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target) &&
                (!notificationIconRef || !notificationIconRef.current.contains(event.target)) // Excluir el icono de notificaciones
            ) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        const fetchNotificaciones = async () => {
            try {
                setIsLoading (true);
                const response = await axios.get(`${API_URL}/notificaciones/`, {
                    withCredentials: true,
                });
                const formattedNotificaciones = response.data.map((notif) => ({
                    id: notif.id,
                    texto: notif.texto,
                    fecha: `${notif.fecha} ${notif.hora}`, // Combinar fecha y hora
                }));

                console.log("Notificaciones cargadas:", formattedNotificaciones);
                setNotificaciones(formattedNotificaciones);
            } catch (error) {
                console.error("Error al cargar las notificaciones:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNotificaciones();

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose, notificationIconRef]);

    const eliminarNotificacion = async (id, e) => {
        e.stopPropagation();
        setEliminadas(prev => [...prev, id]);

        try {
            const response = await axios.get(`${API_URL}/notificaciones/delete/${id}`, {
                withCredentials: true,
            });

            if (response.status === 200) {
                setTimeout(() => {
                    setNotificaciones(prev => prev.filter(notif => notif.id !== id));
                    setEliminadas(prev => prev.filter(elimId => elimId !== id));
                }, 1000);
            }
        } catch (error) {
            console.error("Error al eliminar la notificación:", error);
            setEliminadas(prev => prev.filter(elimId => elimId !== id)); // Revertir la eliminación visual
            setModalTipo(1);
            setModalMensaje('Error al eliminar la notificación.');
        }
    };

    const eliminarTodas = async () => {
        try {
            const response = await axios.get(`${API_URL}/notificaciones/delete`, {
                withCredentials: true,
            });

            if (response.status === 200) {
                setModalTipo(1);
                setModalMensaje('Todas las notificaciones fueron eliminadas.');
                setNotificaciones([]);
                setEliminadas([]);
            }
        } catch (error) {
            console.error("Error al eliminar todas las notificaciones:", error);
            setModalTipo(1);
            setModalMensaje('Error al eliminar todas las notificaciones.');
        }
    };

    const eliminarTodasClick = async () => {
        if (notificaciones.length > 0) {
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar todas las notificaciones?');
        } else {
            setModalTipo(1);
            setModalMensaje('No hay notificaciones para eliminar.');
        }
    };

    return (
        <div className='notificaciones-container' ref={containerRef}>
            {isLoading && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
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
                        notificaciones.map(({ id, texto, fecha }) => (
                            <li
                                key={id}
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
                onConfirm={async () => { await eliminarTodas(); }}
                customClass="modal-notificaciones"
            />
        </div>
    );
};

export default Notificaciones;