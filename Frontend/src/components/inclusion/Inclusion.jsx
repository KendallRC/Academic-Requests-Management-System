import React, { useState } from 'react';
import './Inclusion.css';
import { FaSearch } from 'react-icons/fa';
import Tabla from '../tabla/Tabla';
import InclusionDetail from './InclusionDetail'; // Import the new component

const Inclusion = () => {
    const [solicitudes, setSolicitudes] = useState([
        { id: 1, carnet: '2022093947', nombre: 'Desarrollo de emprendedores', estado: 'Pendiente', estudiante: 'Josue David Echeverria Perez', curso: 'IC1802 INTRODUCCION A LA PROGRAMACION', sede: 'ALAJUELA', grupo: '60', cupos: '5', requisito: 'CA2125 ELEMENTOS DE COMPUTACION', comentario: 'Me encantaría aprender de como puedo desempeñar y aplicar mis conocimientos en un emprendimiento.' },
        { id: 2, carnet: '2021045563', nombre: 'Arquitectura de computadoras', estado: 'Pendiente', estudiante: 'Ana Sofia Solano', curso: 'IC2001 ARQUITECTURA DE COMPUTADORAS', sede: 'CARTAGO', grupo: '10', cupos: '3', requisito: 'IC1802 INTRODUCCION A LA PROGRAMACION', comentario: 'Necesito este curso para avanzar en mi carrera.' },
        { id: 3, carnet: '2024126457', nombre: 'Fundamentos de la organización de computadoras', estado: 'Pendiente', estudiante: 'Carlos Andres Vargas', curso: 'IC2002 FUNDAMENTOS DE ORG. DE COMP.', sede: 'SAN JOSE', grupo: '3', cupos: '2', requisito: 'IC1802 INTRODUCCION A LA PROGRAMACION', comentario: 'Este curso es fundamental para mi.' },
        { id: 4, carnet: '2022083142', nombre: 'Administración de proyectos', estado: 'Aprobada', estudiante: 'Maria Fernanda Rojas', curso: 'ISC3411 ADMINISTRACION DE PROYECTOS', sede: 'LIMON', grupo: '1', cupos: '10', requisito: 'ISC2302 INGENIERIA DE SOFTWARE I', comentario: 'Aprobado por cumplir requisitos.' },
        { id: 5, carnet: '2023559740', nombre: 'Investigación de operaciones', estado: 'Rechazada', estudiante: 'Luis Diego Alvarado', curso: 'IE3001 INVESTIGACION DE OPERACIONES', sede: 'ALAJUELA', grupo: '20', cupos: '0', requisito: 'MA1101 CALCULO I', comentario: 'No cumple con los requisitos previos.' },
    ]);

    const [selectedSolicitud, setSelectedSolicitud] = useState(solicitudes.length > 0 ? solicitudes[0] : null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSelectSolicitud = (solicitud) => {
        setSelectedSolicitud(solicitud);
    };

    const handleAcceptSolicitud = (solicitudId) => {
        console.log("Accepted:", solicitudId);
        setSolicitudes(prevSolicitudes =>
            prevSolicitudes.map(s =>
                s.id === solicitudId ? { ...s, estado: 'Aprobada' } : s
            )
        );
        // Optionally, clear selection or select next
        // setSelectedSolicitud(null);
    };

    const handleRejectSolicitud = (solicitudId) => {
        console.log("Rejected:", solicitudId);
        setSolicitudes(prevSolicitudes =>
            prevSolicitudes.map(s =>
                s.id === solicitudId ? { ...s, estado: 'Rechazada' } : s
            )
        );
        // Optionally, clear selection or select next
        // setSelectedSolicitud(null);
    };

    const handleChangeState = (solicitudId, newState) => {
        setSolicitudes(prevSolicitudes =>
            prevSolicitudes.map(s =>
                s.id === solicitudId ? { ...s, estado: newState } : s
            )
        );
        // Ensure selectedSolicitud is also updated if it's the one being changed
        if (selectedSolicitud && selectedSolicitud.id === solicitudId) {
            setSelectedSolicitud(prev => ({ ...prev, estado: newState }));
        }
    };

    const filteredSolicitudes = solicitudes.filter(s =>
        s.carnet.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.estudiante.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const currentPage = 1;
    const totalPages = 4;

    const tableHeaders = ['Carnet', 'Nombre', 'Estado'];

    const renderInclusionRow = (solicitud) => (
        <tr
            key={solicitud.id}
            className={`inclusion-list-item ${selectedSolicitud && selectedSolicitud.id === solicitud.id ? 'selected' : ''}`}
            onClick={() => handleSelectSolicitud(solicitud)}
        >
            <td className="inclusion-item-carnet">{solicitud.carnet}</td>
            <td className="inclusion-item-nombre">{solicitud.nombre}</td>
            <td className="inclusion-item-estado">
                <span className={`status-badge status-${solicitud.estado.toLowerCase()}`}>
                    {solicitud.estado}
                </span>
            </td>
        </tr>
    );

    return (
        <div className="inclusion-container">
            <div className="inclusion-list-section">
                <h2 className="inclusion-title">
                    Solicitudes de inclusiones
                </h2>
                <div className="inclusion-search-container">
                    <FaSearch className="inclusion-search-icon" />
                    <input
                        type="text"
                        placeholder="Buscar estudiante"
                        className="inclusion-search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <Tabla
                    headers={tableHeaders}
                    data={filteredSolicitudes}
                    renderRow={renderInclusionRow}
                />

                <div className="inclusion-pagination">
                    {[...Array(totalPages)].map((_, i) => (
                        <button key={i + 1} className={`page-button ${currentPage === i + 1 ? 'active' : ''}`}>
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>

            <InclusionDetail
                solicitud={selectedSolicitud}
                onChangeState={handleChangeState}
            />
        </div>
    );
};

export default Inclusion;