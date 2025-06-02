import React, { useState } from 'react';
import './Header.css';
import { MdOutlineNotifications } from "react-icons/md";
import { PiUserCircle } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";
import { HiOutlineBars3 } from "react-icons/hi2"; // Import hamburger icon
import logo from '../assets/logoTEC.svg';
import { Link, useNavigate } from 'react-router-dom';
import Notificaciones from '../components/notificaciones/Notificaciones';

<<<<<<< HEAD
const Header = ({ onMenuToggle, isMobileMenuOpen }) => {
=======
const Header = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

>>>>>>> origin/main
    const [showNotifications, setShowNotifications] = useState(false);

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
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
                <MdOutlineNotifications
                    className="header-icon"
                    onClick={toggleNotifications}
                    style={{ cursor: 'pointer' }}
                />
                <Link to={'/perfil'} className="header-icon-link">
                    <PiUserCircle className="header-icon" />
                </Link>
                <LuLogOut className="header-icon" onClick={doLogout}/>
                {showNotifications && (
                    <Notificaciones onClose={() => setShowNotifications(false)} />
                )}
            </div>
        </header>
    );
};

export default Header;