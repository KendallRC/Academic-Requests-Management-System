import React from 'react';
import { NavLink } from 'react-router-dom';
import './Menu.css';

const Menu = ({ isOpen, onClose }) => {
    const handleLinkClick = () => {
        // Close mobile menu when a link is clicked
        if (onClose) {
            onClose();
        }
    };

    return (
        <header className={`menu-container ${isOpen ? 'menu-open' : ''}`}>
            <nav className="menu-nav">
                <ul className="menu-list">
                    <li>
                        <NavLink
                            to="/inicio"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/levantamiento"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Levantamientos
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/inclusion"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Inclusiones
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/anteproyectos"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Anteproyectos
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/cursos"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Cursos
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/usuarios"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Usuarios
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/solicitudes/edit"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Programación de solicitudes
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/historial"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Historial de solicitudes
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/historialEstudiante"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={handleLinkClick}
                        >
                            Historial de solicitudes (Estudiante)
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Menu;