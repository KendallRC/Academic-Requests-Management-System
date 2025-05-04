import React from 'react';
import './Header.css';
import { MdOutlineNotifications } from "react-icons/md";
import { PiUserCircle } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";
import logo from '../assets/logoTEC.png';

const Header = () => {
    return (
        <header className="header-container">
            <div className="header-left">
                <img src={logo} alt="Logo del Tecnológico de Costa Rica" className="header-logo" />
            </div>
            <div className="header-right">
                <MdOutlineNotifications className="header-icon" />
                <PiUserCircle className="header-icon" />
                <LuLogOut className="header-icon" />
            </div>
        </header>
    );
};

export default Header;