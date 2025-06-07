import React, { useState, useMemo, useEffect } from 'react';
import './Levantamiento.css';
import axios from 'axios'
import { FaSearch } from 'react-icons/fa';
import Tabla from '../tabla/Tabla';
import Detail from '../tabla/DetalleSolicitud';

const Levantamiento = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    
    const [solicitudes, setSolicitudes] = useState([]);
  
    const [originalSolicitudes, setOriginalSolicitudes] = useState(null); 
    const [selectedSolicitud, setSelectedSolicitud] = useState(solicitudes.length > 0 ? solicitudes[0] : null);
    const [stateChanged, setStateChanged] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);

    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
            const response = await axios.get(`${API_URL}/solicitudes/levantamiento/get_all`, {
                withCredentials: true,
            });
            const result = response.data;
            const solicitudesFormateadas = result.map(s => ({
                id: s.id,
                tipo: s.tipo,
                carne: s.carne_estudiante,
                estado: s.estado,
                estudiante: s.nombre_estudiante,
                curso_matricular: s.curso_matricular,
                curso_levantar: s.curso_levantar,  // usar periodo directamente
                retroalimentacion: s.retroalimentacion,        // usar año directamente
                situacion_especial: s.situacion_especial,
                periodo: s.periodo,
                anho: s.anho,
                sede: "Cartago"
            }));

            setSolicitudes(solicitudesFormateadas);
          
            } catch (error) {
            console.error("Error al cargar las solicitudes:", error);
            }
        };

        fetchSolicitudes();
        }, []);

    const handleNotificarResultados = async () => {
        try {
            console.log(solicitudes)
            const response = await axios.post(
                `${API_URL}/notificaciones/notificar_resultados`,
                solicitudes, // este es el cuerpo JSON (puede ser un array directamente)
                {
                    withCredentials: true,
                    headers: {
                    "Content-Type": "application/json",
                    },
                }
            );
                        if (response.status === 200 && response.data.message) {
                alert(response.data.message);
            } else {
                alert('Respuesta inesperada del servidor al notificar resultados.');
            }
        } catch (error) {
            console.error("Error al notificar resultados:", error);
            const errorMessage = error.response?.data?.message || error.message || 'Error desconocido al notificar resultados.';
            alert(`Error al notificar resultados: ${errorMessage}`);
        }
    };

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
        console.log("LLEGA ACA A REVISAR")
        setOriginalSolicitudes(null); // Clear the backup as current state is now "original"
        setStateChanged(false); // No more unsaved changes
    };

    const filteredSolicitudes = useMemo(() => {
        return solicitudes.filter(s => {
            const term = searchTerm.toLowerCase();
            return (
                s.carne.toLowerCase().includes(term) ||
                s.curso_levantar.toLowerCase().includes(term) ||
                (s.estudiante && s.estudiante.toLowerCase().includes(term))
            );
        });
    }, [solicitudes, searchTerm]);

    const tableHeaders = [
        { name: 'Carné', key: 'carne' },
        { name: 'Curso', key: 'curso_levantar' },
        { name: 'Estado', key: 'estado' }
    ];

    const renderlevantamientoRow = (solicitud) => (
        <tr
            key={solicitud.id}
            className={`levantamiento-list-item ${selectedSolicitud && selectedSolicitud.id === solicitud.id ? 'selected' : ''}`}
            onClick={() => handleSelectSolicitud(solicitud)}
        >
            <td className="levantamiento-item-carne">{solicitud.carne}</td>
            <td className="levantamiento-item-curso">{solicitud.curso_levantar}</td>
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
                <div className="levantamiento-title-container">
                    <h2 className="levantamiento-title ">
                        Levantamientos de requisitos
                    </h2>
                    <button
                        className="levantamiento-notificar progra-save-btn"
                        onClick={handleNotificarResultados}
                    >
                        Notificar resultados 
                    </button>
                </div>
                <div className="search-container">
                    <FaSearch className="levantamiento-search-icon" />
                    <input
                        type="text"
                        placeholder="Buscar solicitud"
                        className="levantamiento-search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
            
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