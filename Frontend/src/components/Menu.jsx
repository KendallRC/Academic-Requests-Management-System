import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import './Menu.css';
import { AuthContext } from '../contexts/authcontext/Index';

const Menu = ({ isOpen, onClose }) => {
    const { role } = useContext(AuthContext);
    const handleLinkClick = () => {
        // Close mobile menu when a link is clicked
        if (onClose) {
            onClose();
        }
    };

    const menuItems = [
        { path: '/inicio', label: 'Dashboard', roles: ['Administrador', 'Asistente', 'Profesora'] },
        { path: '/levantamiento', label: 'Levantamientos', roles: ['Administrador', 'Asistente'] },
        { path: '/inclusion', label: 'Inclusiones',  roles: ['Administrador', 'Asistente'] },
        { path: '/anteproyectos', label: 'Anteproyectos', roles: ['Administrador', 'Profesora'] },
        { path: '/cursos', label: 'Cursos',  roles: ['Administrador', 'Asistente'] },
        { path: '/usuarios', label: 'Usuarios', roles: ['Administrador', 'Asistente'] },
        { path: '/solicitudes/edit', label: 'Programación de solicitudes', roles: ['Administrador', 'Asistente'] },
        { path: '/historial', label: 'Historial de solicitudes', roles: ['Administrador', 'Asistente'] },
        { path: '/historialEstudiante', label: 'Historial de solicitudes', roles: ['Administrador', 'Estudiante'] },
    ];

    const isAuthorized = (allowedRoles) => allowedRoles.includes(role);

    return (
        <header className={`menu-container ${isOpen ? 'menu-open' : ''}`}>
            <nav className="menu-nav">
                <ul className="menu-list">
                    {menuItems
                        .filter(item => isAuthorized(item.roles))
                        .map(({ path, label }) => (
                            <li key={path}>
                                <NavLink
                                    to={path}
                                    className={({ isActive }) => `menu-link ${isActive ? 'active' : ''}`}
                                    onClick={handleLinkClick}
                                >
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                </ul>
            </nav>
        </header>
    );
};

export default Menu;