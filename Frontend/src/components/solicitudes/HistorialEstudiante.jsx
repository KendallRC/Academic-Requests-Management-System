import React, { useState, useMemo, useCallback, useEffect, useContext } from 'react'; // Added useContext
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useNavigate and useLocation
import './HistorialEstudiante.css';
import { PiTrashSimpleBold } from "react-icons/pi";

import { IoMdAdd } from "react-icons/io";
import { FaSearch, FaEdit } from "react-icons/fa"; // Ensure FaEdit is imported
import ModalMessage from '../../pages/ModalMessage';
import Tabla from '../tabla/Tabla';
import { AuthContext } from '../../contexts/authcontext/Index'; // Assuming this is the correct path

const getCurrentPeriodName = () => {
    const month = new Date().getMonth(); // 0-11 (Jan-Dec)
    if (month >= 0 && month <= 4) return "Semestre I"; // Jan to May
    if (month >= 5 && month <= 6) return "Verano";    // June to July
    if (month >= 7 && month <= 11) return "Semestre II"; // Aug to Dec
    return "Semestre I"; // Fallback
};

const HistorialEstudiante = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const { user } = useContext(AuthContext); // Get user from AuthContext

    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); 
    const [data, setData] = useState([]);
    const [tipoFiltro, setTipoFiltro] = useState('Todas');
    const [selectedYear, setSelectedYear] = useState(''); // State for selected year
    const [selectedPeriod, setSelectedPeriod] = useState(''); // State for selected period
    const [isLoadingTable, setIsLoadingTable] = useState(true); // Renamed to avoid conflict with modal's isLoading

    const [fetchedPeriodos, setFetchedPeriodos] = useState({ levantamiento: null, inclusion: null });
    const [isLoadingPeriodos, setIsLoadingPeriodos] = useState(true);

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    useEffect(() => {
        const fetchSolicitudes = async () => {
            setIsLoadingTable(true); // Set loading to true before fetching
            try {
                const response = await axios.get(`${API_URL}/solicitudes/historial/estudiante`, {
                    withCredentials: true
                });
                const result = response.data;
                const solicitudesFormateadas = result.map(s => ({
                    id: s.id,
                    tipo: s.tipo,
                    estado: s.estado,
                    grupo: s.grupo,
                    curso: s.curso_matricular,
                    curso_levantar: s.curso_levantar,
                    periodo: s.periodo,
                    año: s.anho,
                    situacion_especial: s.situacion_especial,
                    retroalimentacion: s.retroalimentacion,
                }));
                setData(solicitudesFormateadas);
                console.log("Solicitudes cargadas:", solicitudesFormateadas);
            } catch (error) {
                console.error("Error al cargar las solicitudes:", error);
                setData([]); // Clear data on error
            } finally {
                setIsLoadingTable(false); // Set loading to false after fetching or error
            }
        };

        fetchSolicitudes();
        }, [API_URL]); // Added API_URL to dependency array

    useEffect(() => {
        const fetchActivePeriodos = async () => {
            setIsLoadingPeriodos(true);
            const currentPeriodName = getCurrentPeriodName();
            let levantamientoData = { activo: false }; // Default to inactive
            let inclusionData = { activo: false }; // Default to inactive

            try {
                const levantamientoResponse = await axios.get(`${API_URL}/recepcion/levantamiento/periodo_recepcion`, {
                    params: { periodo: currentPeriodName },
                    withCredentials: true,
                });
                console.log("Levantamiento response:", levantamientoResponse.data);
                if (levantamientoResponse.data && levantamientoResponse.data.activo === true) {
                    const d = levantamientoResponse.data;
                    levantamientoData = {
                        id: d.id,
                        anho: d.anho_periodo,
                        periodo: d.nombre_periodo,
                        inicio: d.fecha_inicio_recepcion,
                        fin: d.fecha_fin_recepcion,
                        activo: true,
                    };
                }
                // If backend returns data but activo is false, it remains { activo: false }
                // If backend returns 200 with `false` as data (not typical for this setup, but defensive)
                else if (levantamientoResponse.data === false) {
                     levantamientoData = { activo: false };
                }

            } catch (error) {
                console.error("Error fetching levantamiento period, or period not active/found:", error.response?.data?.msg || error.message);
                // Keep levantamientoData as { activo: false } (already default)
            }

            try {
                const inclusionResponse = await axios.get(`${API_URL}/recepcion/inclusion/periodo_recepcion`, {
                    params: { periodo: currentPeriodName },
                    withCredentials: true,
                });
                if (inclusionResponse.data && inclusionResponse.data.activo === true) {
                    const d = inclusionResponse.data;
                    inclusionData = {
                        id: d.id,
                        anho: d.anho_periodo,
                        periodo: d.nombre_periodo,
                        inicio: d.fecha_inicio_recepcion,
                        fin: d.fecha_fin_recepcion,
                        activo: true,
                    };
                }
                else if (inclusionResponse.data === false) {
                    inclusionData = { activo: false };
                }
            } catch (error) {
                console.error("Error fetching inclusion period, or period not active/found:", error.response?.data?.msg || error.message);
                // Keep inclusionData as { activo: false } (already default)
            }

            setFetchedPeriodos({ levantamiento: levantamientoData, inclusion: inclusionData });
            setIsLoadingPeriodos(false);
            console.log("Fetched active periods:", { levantamiento: levantamientoData, inclusion: inclusionData });
        };

        fetchActivePeriodos();
    }, [API_URL]);

    const headers = [
        { name:'Tipo', key: 'tipo' },
        { name: 'Curso', key: 'curso'},
        { name: 'Año', key: 'año'},
        { name: 'Periodo', key: 'periodo'},
        { name: 'Estado', key: 'estado'}
    ];

    // Effect to handle data updates from forms (create/edit)
    useEffect(() => {
        if (location.state?.updatedSolicitud) {
            const updated = location.state.updatedSolicitud;
            setData(prevData => prevData.map(item => item.id === updated.id ? updated : item));
            navigate(location.pathname, { replace: true, state: {} }); // Clear state
        } else if (location.state?.newSolicitud) {
            const newSolicitud = location.state.newSolicitud;
            setData(prevData => [...prevData, newSolicitud]);
            navigate(location.pathname, { replace: true, state: {} }); // Clear state
        }
    }, [location.state, navigate]);


    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedRows(selectedData);
    }, []);

    const handleDelete = async () => {
        try {
            const selectedSolicitudes = selectedRows.map(solicitud => solicitud.id);

            await axios.delete(`${API_URL}/solicitudes/estudiante/eliminar`, {
                data: { id_solicitudes: selectedSolicitudes },
                withCredentials: true
            });

            // Actualizas localmente la lista para quitar las solicitudes eliminadas
            const newData = data.filter(item => !selectedSolicitudes.includes(item.id));
            setData(newData);
            setSelectedRows([]);
            setModalTipo(1);
            if (selectedSolicitudes.length > 1) setModalMensaje('Las solicitudes fueron eliminadas exitosamente.');
            else setModalMensaje(`La solicitud fue eliminada exitosamente.`);
        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al eliminar las solicitudes.');
        }
        };


    const handleTrashClick = async() => {
        if (selectedRows.length === 0) {
            setModalTipo(1);
            setModalMensaje('Por favor seleccione al menos una solicitud para eliminar.');
        } else{
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar las solicitudes seleccionadas?');
        }
    };

    const handleAddClick = () => {
        setModalTipo(4); 
        setModalMensaje('¿Qué tipo de solicitud desea crear?');
    };

    const yearOptions = useMemo(() => {
        const options = [];
        const fallbackStartYear = 2020; // Example fallback
        const endYear = Math.max(new Date().getFullYear(), 2025);
        for (let year = fallbackStartYear; year <= endYear; year++) {
            options.push(year);
        }

        return options.sort((a, b) => b - a); // Show most recent years first
    }, [user]);

    const handleEdit = (solicitud) => {
        if (solicitud.tipo === "Levantamiento") {
            navigate(`/historialEstudiante/editLevantamiento/${solicitud.id}`, { state: { solicitudToEdit: solicitud } });
        } else if (solicitud.tipo === "Inclusion") {
            navigate(`/historialEstudiante/editInclusion/${solicitud.id}`, { state: { solicitudToEdit: solicitud } });
        }
    };

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps} onDoubleClick={() => handleEdit(row)}> {/* Double-click to edit */}
            <td>{row.tipo}</td>
            <td>{row.curso}</td>
            <td>{row.año}</td>
            <td>{row.periodo}</td>
            <td className={`status-badge ${
                row.estado === "Rechazada" ?  "rejected" :
                row.estado === "Aprobada" ? "approved" : "pending"
            }`}>
                {row.estado}
            </td>
        </tr>
    );

    const closeModal = () => {
        setModalMensaje('');
        setModalTipo('');
    };

    const handleModalConfirm = async (choice, year, periodo) => { 
        if (modalTipo === 2) { 
            await handleDelete(); 
        } else if (modalTipo === 4) { 
            if (choice === 'levantamiento') {
                navigate('/historialEstudiante/newLevantamiento', { state: { anho: year, periodo: periodo } });
            } else if (choice === 'inclusion') {
                navigate('/historialEstudiante/newInclusion', { state: { anho: year, periodo: periodo } });
            }
            closeModal(); 
        } else {
            closeModal();
        }
    };

    const filteredData = useMemo(() => {
            return data.filter(row => {
                const term = searchTerm.toLowerCase();
                const matchesSearch = (
                    row.tipo.toLowerCase().includes(term) ||
                    (row.periodo && row.periodo.toLowerCase().includes(term)) || // Added check for row.periodo
                    (row.año && row.año.toString().toLowerCase().includes(term)) || // Added check for row.año
                    row.estado.toLowerCase().includes(term) ||
                    (row.curso && row.curso.toLowerCase().includes(term)) // Added check for row.curso
                );
    
                const matchesTipo =
                    tipoFiltro === 'Todas' || row.tipo.toLowerCase() === tipoFiltro.toLowerCase();
                
                // Add year and period filters
                const matchesYear = selectedYear === '' || (row.año && row.año.toString() === selectedYear);
                const matchesPeriod = selectedPeriod === '' || (row.periodo && row.periodo.toLowerCase() === selectedPeriod.toLowerCase()); // Ensure case-insensitivity for period matching if needed, or ensure data consistency

                return matchesSearch && matchesTipo && matchesYear && matchesPeriod;
            });
        }, [data, searchTerm, tipoFiltro, selectedYear, selectedPeriod]);

    return (
        <div className="historial-container">
            <div className="historial-estudiante-header">
                <h1 className="historial-estudiante-title">Solicitudes</h1>
                <div className="historial-estudiante-header-icons">
                    <IoMdAdd  className="historial-estudiante-icon" onClick={handleAddClick} title="Crear Solicitud"/>
                    <FaEdit 
                        className={`historial-estudiante-icon ${selectedRows.length !== 1 ? 'disabled' : ''}`}
                        onClick={() => {
                            if (selectedRows.length === 1) {
                                handleEdit(selectedRows[0]);
                            }
                        }}
                        title={selectedRows.length !== 1 ? "Seleccione una solicitud para editar" : "Editar Solicitud"}
                    />
                    <PiTrashSimpleBold 
                        className={`historial-estudiante-icon ${selectedRows.length === 0 ? 'disabled' : ''}`} 
                        onClick={handleTrashClick} 
                        title={selectedRows.length === 0 ? "Seleccione solicitudes para eliminar" : "Eliminar Solicitudes"}
                    />
                </div>
            </div>
            <div className="search-container">
                <FaSearch className="levantamiento-search-icon" />
                <input
                    type="text"
                    placeholder="Filtrar Solicitud"
                    className="levantamiento-search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            <select  
                className='periodo-select'
                value={selectedYear}
                onChange={(e) => {
                    setSelectedYear(e.target.value);
                }}
            >
                <option value=""> Año </option> 
                {yearOptions.map((year) => (
                    <option key={year} value={year}>
                        {year}
                    </option>
                ))}
            </select>
            <select  
                className='periodo-select'
                value={selectedPeriod}
                onChange={(e) => {
                    setSelectedPeriod(e.target.value);
                }}
            >
                <option value="">Periodo</option> 
                {["Semestre I", "Semestre II", "Verano"].map((periodo, index) => ( // Standardized to "Semestre I"
                    <option key={index} value={periodo}>
                        {periodo} 
                    </option>
                ))}
            </select>   
            </div>
            <Tabla
                headers={headers}
                data={filteredData}
                renderRow={renderRow}
                withFilter={true}
                setData={setData}
                sortConfig={sortConfig}
                onRequestSort={requestSort}
                selectable={true}
                onSelectionChange={handleSelectionChange}
                isLoading={isLoadingTable} // Pass isLoadingTable prop
            />
            <ModalMessage
                tipo={modalTipo}
                data={fetchedPeriodos} // Use fetchedPeriodos here
                mensaje={modalMensaje}
                onClose={closeModal}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
};

export default HistorialEstudiante;