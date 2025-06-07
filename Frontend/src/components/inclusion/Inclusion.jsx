import React, { useState, useMemo, useEffect} from 'react'; // Added useMemo
import './Inclusion.css';
import axios from 'axios'
import { FaSearch } from 'react-icons/fa';
import Tabla from '../tabla/Tabla';
import Detail from '../tabla/DetalleSolicitud';

const periodos = [
    { id: 1, name: 'Semestre 1-2025', tipo: "inclusion", periodo: '2025-1', inicio: '2025-01-25', fin: '2025-07-25' },
    { id: 2, name: 'Semestre 2-2025', tipo: "inclusion", periodo: '2025-2', inicio: '2025-08-01', fin: '2025-12-15' }
];

const Inclusion = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [solicitudes, setSolicitudes] = useState([]);
    const [stateChanged, setStateChanged] = useState(false);
    const [selectedSolicitud, setSelectedSolicitud] = useState(solicitudes.length > 0 ? solicitudes[0] : null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
  
    
    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
            const response = await axios.get(`${API_URL}/solicitudes/inclusion/get_all`, {
                withCredentials: true,
            });
            const result = response.data;
            const solicitudesFormateadas = result.map(s => ({
                id: s.id,
                tipo: s.tipo,
                carne: s.carne_estudiante,
                estado: s.estado,
                curso_matricular: s.curso_matricular,
                estudiante: s.nombre_estudiante,
                curso_levantar: s.curso_levantar,  // usar periodo directamente
                retroalimentacion: s.retroalimentacion,        // usar año directamente
                situacion_especial: s.situacion_especial,
                cupos: s.cupos,
                numero_grupo: s.numero_grupo,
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
    
    const handleSelectSolicitud = async (solicitud) => {

        try{
            const response = await axios.get(`${API_URL}/solicitudes/inclusion/get_cupos`, {
                params: {id: solicitud.id},
                withCredentials: true,
            });
            const result = response.data;

            solicitud.cupos = result;
    
        }
        catch{
            console.error("Error al cargar la solicitud:", error);
        }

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
        // "Saving" means the current 'solicitudes' state is now the new baseline.
        // In a real app, you would make an API call here to persist changes
        setOriginalSolicitudes(null); // Clear the backup as current state is now "original"
        setStateChanged(false); // No more unsaved changes

    };

    const filteredSolicitudes = useMemo(() => {
        return solicitudes.filter(s => {
            const term = searchTerm.toLowerCase();
            return (
                s.carne.toLowerCase().includes(term) ||
                s.curso_matricular.toLowerCase().includes(term) ||
                (s.estudiante && s.estudiante.toLowerCase().includes(term))
            );
        });
    }, [solicitudes, searchTerm]);

    const tableHeaders = [
        { name: 'Carné', key: 'carne' },
        { name: 'Curso', key: 'curso_matricular' },
        { name: 'Estado', key: 'estado' }
    ]; // Using object array for headers for clarity

    const renderInclusionRow = (solicitud) => (
        <tr
            key={solicitud.id}
            className={`inclusion-list-item ${selectedSolicitud && selectedSolicitud.id === solicitud.id ? 'selected' : ''}`}
            onClick={() => handleSelectSolicitud(solicitud)}
        >
            <td className="inclusion-item-carne">{solicitud.carne}</td>
            <td className="inclusion-item-curso">{solicitud.curso_matricular}</td>
            <td className="inclusion-item-estado">
                <span className={`status-badge  ${solicitud.estado === "Rechazada" ?  "rejected" : `${solicitud.estado === "Aprobada" ? "approved" : "pending"}`}`}>
                    {solicitud.estado}
                </span>
            </td>
        </tr>
    );

    const handleNotificarResultados = async () => {
        try {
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
    }

    return (
        <div className="inclusion-container">
            <div className="inclusion-list-section">
                <div className="levantamiento-title-container">
                    <h2 className="inclusion-title">
                        Inclusiones
                    </h2>
                    <button
                        className="levantamiento-notificar progra-save-btn"
                        onClick={handleNotificarResultados}
                    >
                        Notificar resultados 
                    </button>
                </div>
                <div className="search-container">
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
                    data={filteredSolicitudes} // Pass only filtered data
                    renderRow={renderInclusionRow}
                    withFilter={true}
                    setData={setSolicitudes}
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
                tipoSolicitud="inclusion"
            />
        </div>
    );
};

export default Inclusion;