import React from 'react';
import './Header.css';
import { FaBell, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="header-container">
            <div className="header-left">
                <h1 className="header-logo">TEC | Tecnológico de Costa Rica</h1>
            </div>
            <div className="header-right">
                <FaBell className="header-icon" />
                <FaUserCircle className="header-icon" />
                <FaSignOutAlt className="header-icon" />
            </div>
        </header>
    );
};

export default Header;