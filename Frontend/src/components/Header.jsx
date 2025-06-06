import React, { useEffect, useRef, useState } from 'react';
import './Header.css';
import axios from 'axios';
import { MdOutlineNotifications } from "react-icons/md";
import { PiUserCircle } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";
import { HiOutlineBars3 } from "react-icons/hi2";
import logo from '../assets/logoTEC.svg';
import { Link, useNavigate } from 'react-router-dom';
import Notificaciones from '../components/notificaciones/Notificaciones';

const Header = ({ onMenuToggle, isMobileMenuOpen }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [hasNotifications, setHasNotifications] = useState(false);

    const [showNotifications, setShowNotifications] = useState(false);
    const notificationIconRef = useRef(null); // Ref para el icono de notificaciones

    const handleNotificationClick = () => {
        setShowNotifications((prev) => {
            return !prev;
        });
    };

    const doLogout = async () => {
        try {
            const response = await fetch(`${API_URL}/login/logout`, {
                method: 'POST',
                credentials: 'include'
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Error cerrando sesión.');
            }

            navigate('/login');
        } catch (error) {
            throw error;
        }
    };

    useEffect(() => {
        const fetchNotificaciones = async () => {
            try {
                const response = await axios.get(`${API_URL}/notificaciones/existen_nuevas_notificaciones`, {
                    withCredentials: true,
                });

                setHasNotifications(response.data);
            } catch (error) {
                console.error("Error al verificar si hay notificaciones:", error);
            }
        };

        fetchNotificaciones();
    }, []);

    return (
        <header className="header-container">
            <div className="header-left">
                <HiOutlineBars3
                    className="header-hamburger"
                    onClick={onMenuToggle}
                />
                <img src={logo} alt="Logo del Tecnológico de Costa Rica" className="header-logo" />
            </div>
            <div className="header-right">
                <div className="notification-wrapper" ref={notificationIconRef} onClick={handleNotificationClick}>
                    <MdOutlineNotifications className="header-icon" style={{ cursor: 'pointer' }}/>
                    {hasNotifications && <span className="notification-badge"></span>}
                </div>

                <Link to={'/perfil'} className="header-icon-link">
                    <PiUserCircle className="header-icon" />
                </Link>
                <LuLogOut className="header-icon" onClick={doLogout}/>
                {showNotifications && (
                    <Notificaciones
                        onClose={() => setShowNotifications(false)} 
                        notificationIconRef={notificationIconRef} // Pasar el ref al componente Notificaciones
                    />
                )}
            </div>
        </header>
    );
};

export default Header;