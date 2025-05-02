import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUsers, FaBook, FaBriefcase } from 'react-icons/fa'; // Import icons
import './Menu.css';

const Menu = () => {
    return (
        <header className="menu-container">
            <nav className="menu-nav">
                <ul className="menu-list">
                    <li>
                        <NavLink
                            to="/inicio"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <FaHome className="menu-icon" /> Inicio
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/inclusion"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <FaUsers className="menu-icon" /> Inclusiones
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/levantamiento"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <FaBook className="menu-icon" /> Levantamientos
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/anteproyectos"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <FaBriefcase  className="menu-icon" /> Anteproyectos
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Menu;