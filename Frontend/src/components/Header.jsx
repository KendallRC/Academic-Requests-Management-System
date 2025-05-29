import React, { useState } from 'react';
import './Header.css';
import { MdOutlineNotifications } from "react-icons/md";
import { PiUserCircle } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";
import logo from '../assets/logoTEC.svg';
import { Link, useNavigate } from 'react-router-dom';
import Notificaciones from '../components/notificaciones/Notificaciones';

const Header = () => {
    const [showNotifications, setShowNotifications] = useState(false);

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
    };

    return (
        <header className="header-container">
            <div className="header-left">
                <img src={logo} alt="Logo del Tecnológico de Costa Rica" className="header-logo" />
            </div>
            <div className="header-right">
                <MdOutlineNotifications
                    className="header-icon"
                    onClick={toggleNotifications} // Add click handler
                    style={{ cursor: 'pointer' }} // Optional: make it clear it's clickable
                />
                <Link to={'/perfil'} className="header-icon-link">
                    <PiUserCircle className="header-icon" />
                </Link>
                <LuLogOut className="header-icon" />
                {showNotifications && (
                    <Notificaciones onClose={() => setShowNotifications(false)} />
                )}
            </div>
        </header>
    );
};

export default Header;