import React from 'react';
import { NavLink } from 'react-router-dom';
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
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/levantamiento"
                            className={({ isActive }) =>
                                `menu-link ${isActive ? 'active' : ''}`
                            }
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