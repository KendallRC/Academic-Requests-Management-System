import React, { useState, useMemo } from 'react';
import './Levantamiento.css';
import { FaSearch } from 'react-icons/fa';
import Tabla from '../tabla/Tabla';
import Detail from '../tabla/DetalleSolicitud';

const periodos = [
    { id: 1, name: 'Semestre 1-2025', tipo: "levantamiento", periodo: '2025-1', inicio: '2025-01-25', fin: '2025-07-25' },
    { id: 2, name: 'Semestre 2-2025', tipo: "levantamiento", periodo: '2025-2', inicio: '2025-08-01', fin: '2025-12-15' }
];

const Levantamiento = () => {
    const [solicitudes, setSolicitudes] = useState([
        { id: 1, carnet: '2022093947', nombre: 'Desarrollo de emprendedores', estado: 'Pendiente', estudiante: 'Josue David Echeverria Perez', curso: 'IC1802 INTRODUCCION A LA PROGRAMACION', sede: 'ALAJUELA', grupo: '60', cupos: '5', requisito: 'CA2125 ELEMENTOS DE COMPUTACION', comentario: 'Me encantaría aprender de como puedo desempeñar y aplicar mis conocimientos en un emprendimiento.', rejectionReason: '' },
        { id: 2, carnet: '2021045563', nombre: 'Arquitectura de computadoras', estado: 'Pendiente', estudiante: 'Ana Sofia Solano', curso: 'IC2001 ARQUITECTURA DE COMPUTADORAS', sede: 'CARTAGO', grupo: '10', cupos: '3', requisito: 'IC1802 INTRODUCCION A LA PROGRAMACION', comentario: 'Necesito este curso para avanzar en mi carrera.', rejectionReason: '' },
        { id: 3, carnet: '2024126457', nombre: 'Fundamentos de la organización de computadoras', estado: 'Pendiente', estudiante: 'Carlos Andres Vargas', curso: 'IC2002 FUNDAMENTOS DE ORG. DE COMP.', sede: 'SAN JOSE', grupo: '3', cupos: '2', requisito: 'IC1802 INTRODUCCION A LA PROGRAMACION', comentario: 'Este curso es fundamental para mi.', rejectionReason: '' },
        { id: 4, carnet: '2022083142', nombre: 'Administración de proyectos', estado: 'Aprobada', estudiante: 'Maria Fernanda Rojas', curso: 'ISC3411 ADMINISTRACION DE PROYECTOS', sede: 'LIMON', grupo: '1', cupos: '10', requisito: 'ISC2302 INGENIERIA DE SOFTWARE I', comentario: 'Aprobado por cumplir requisitos.', rejectionReason: '' },
        { id: 5, carnet: '2023559740', nombre: 'Investigación de operaciones', estado: 'Rechazada', estudiante: 'Luis Diego Alvarado', curso: 'IE3001 INVESTIGACION DE OPERACIONES', sede: 'ALAJUELA', grupo: '20', cupos: '0', requisito: 'MA1101 CALCULO I', comentario: 'No cumple con los requisitos previos.', rejectionReason: 'No cumple con los requisitos académicos para el curso.' }, // Example with a reason
    ]);
    const [originalSolicitudes, setOriginalSolicitudes] = useState(null); 
    const [selectedSolicitud, setSelectedSolicitud] = useState(solicitudes.length > 0 ? solicitudes[0] : null);
    const [stateChanged, setStateChanged] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);

    const handleSelectSolicitud = (solicitud) => {
        setSelectedSolicitud(solicitud);
    };

    const requestSort = (headerDisplayOrKey) => {
        const dataAccessKey = (typeof headerDisplayOrKey === 'object' && headerDisplayOrKey.key)
            ? headerDisplayOrKey.key
            : String(headerDisplayOrKey).toLowerCase();

        let direction = 'ascending';
        if (sortConfig && sortConfig.key === dataAccessKey && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key: dataAccessKey, direction });
    };

    
    const handleChangeState = (solicitudId, newState, reason = '') => {
        if (!stateChanged) { // If this is the first change in an "editing session"
            // Store a deep copy of the current solicitudes state
            setOriginalSolicitudes(JSON.parse(JSON.stringify(solicitudes)));
        }

        const newSolicitudes = solicitudes.map(s =>
            s.id === solicitudId ? { 
                ...s, 
                estado: newState, 
                rejectionReason: newState === "Rechazada" ? reason : '' // Store reason if rejected, else clear
            } : s
        );
        setSolicitudes(newSolicitudes);
        setStateChanged(true); // Mark that there are unsaved changes

        if (newSolicitudes.length === 0) {
            setSelectedSolicitud(null);
        } else {
            const processedItemIndex = newSolicitudes.findIndex(s => s.id === solicitudId);
            if (processedItemIndex !== -1) {
                if (newSolicitudes.length === 1) {
                    setSelectedSolicitud(newSolicitudes[0]);
                } else {
                    const nextIndex = (processedItemIndex + 1) % newSolicitudes.length;
                    setSelectedSolicitud(newSolicitudes[nextIndex]);
                }
            } else {
                setSelectedSolicitud(newSolicitudes.length > 0 ? newSolicitudes[0] : null);
            }
        }
    };

    const handleCancelChanges = () => {
        if (originalSolicitudes) {
            setSolicitudes(originalSolicitudes); // Revert to the original list

            // Attempt to re-select the previously selected item by its ID in the reverted list
            const previouslySelectedId = selectedSolicitud ? selectedSolicitud.id : null;
            let reselectedItem = null;
            if (previouslySelectedId) {
                reselectedItem = originalSolicitudes.find(s => s.id === previouslySelectedId);
            }
            
            setSelectedSolicitud(reselectedItem || (originalSolicitudes.length > 0 ? originalSolicitudes[0] : null));
            setOriginalSolicitudes(null); // Clear the backup
        }
        setStateChanged(false); // No more unsaved changes
    };

    const handleSaveChanges = () => {
        setOriginalSolicitudes(null); // Clear the backup as current state is now "original"
        setStateChanged(false); // No more unsaved changes
    };

    const filteredSolicitudes = useMemo(() => {
        return solicitudes.filter(s => {
            const term = searchTerm.toLowerCase();
            return (
                s.carnet.toLowerCase().includes(term) ||
                s.nombre.toLowerCase().includes(term) ||
                (s.estudiante && s.estudiante.toLowerCase().includes(term))
            );
        });
    }, [solicitudes, searchTerm]);

    const tableHeaders = [
        { name: 'Carnet', key: 'carnet' },
        { name: 'Nombre', key: 'nombre' },
        { name: 'Estado', key: 'estado' }
    ];

    const renderlevantamientoRow = (solicitud) => (
        <tr
            key={solicitud.id}
            className={`levantamiento-list-item ${selectedSolicitud && selectedSolicitud.id === solicitud.id ? 'selected' : ''}`}
            onClick={() => handleSelectSolicitud(solicitud)}
        >
            <td className="levantamiento-item-carnet">{solicitud.carnet}</td>
            <td className="levantamiento-item-nombre">{solicitud.nombre}</td>
            <td className="levantamiento-item-estado">
                <span
                    className={`status-badge ${solicitud.estado === "Rechazada" ?  "rejected" : `${solicitud.estado === "Aprobada" ? "approved" : "pending"}`}`}>
                    {solicitud.estado}
                </span>
            </td>
        </tr>
    );

    return (
        <div className="levantamiento-container">
            <div className="levantamiento-list-section">
                <h2 className="levantamiento-title">
                    Levantamientos de requisitos
                </h2>
                <div className="search-container">
                    <FaSearch className="levantamiento-search-icon" />
                    <input
                        type="text"
                        placeholder="Buscar solicitud"
                        className="levantamiento-search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select  
                        className='periodo-select'
                        onChange={(e) => {
                            
                        }}
                    >
                        <option value="Todas" >Periodo</option>
                        {periodos.map((periodo) => (
                            <option key={periodo.id} value={periodo.tipo}>
                                {periodo.name} ({periodo.tipo.charAt(0).toUpperCase() + periodo.tipo.slice(1)})
                            </option>
                        ))}
                    </select>
                </div>

                <Tabla
                    headers={tableHeaders}
                    data={filteredSolicitudes} // Pass only filtered data
                    renderRow={renderlevantamientoRow}
                    setData={setSolicitudes} // Assuming you want to set data in the parent component
                    withFilter={true} // Assuming you want the filter icon placeholder
                    sortConfig={sortConfig}
                    onRequestSort={requestSort}
                />
                { stateChanged && (
                    <div className="form-actions">
                        <button 
                            type="button"
                            className="submit-button cancel-button"
                            onClick={handleCancelChanges}
                        >
                            Cancelar
                        </button>
                        <button 
                            type="button" 
                            className="submit-button"
                            onClick={handleSaveChanges}
                            >
                            Guardar Cambios
                        </button>
                    </div>
                )}
            </div>
                <Detail
                    solicitud={selectedSolicitud}
                    onChangeState={handleChangeState}
                    tipoSolicitud="levantamiento" // Set appropriate tipoSolicitud
                />
        </div>
    );
};

export default Levantamiento;