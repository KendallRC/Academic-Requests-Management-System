import React, { useState } from 'react';
import './Header.css';
import { MdOutlineNotifications } from "react-icons/md";
import { PiUserCircle } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";
import { HiOutlineBars3 } from "react-icons/hi2"; // Import hamburger icon
import logo from '../assets/logoTEC.svg';
import { Link, useNavigate } from 'react-router-dom';
import Notificaciones from '../components/notificaciones/Notificaciones';

const Header = ({ onMenuToggle, isMobileMenuOpen }) => {
    const [showNotifications, setShowNotifications] = useState(false);

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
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
                <LuLogOut className="header-icon" />
                {showNotifications && (
                    <Notificaciones onClose={() => setShowNotifications(false)} />
                )}
            </div>
        </header>
    );
};

export default Header;