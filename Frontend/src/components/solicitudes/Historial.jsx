import React, { useState, useMemo, useCallback, useEffect, useContext} from 'react';
import axios from 'axios';
import './Historial.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import ModalMessage from '../../pages/ModalMessage';
import { FaSearch } from "react-icons/fa";
import Tabla from '../tabla/Tabla';
import { AuthContext } from '../../contexts/authcontext/Index'; // Assuming this is the correct path

const Historial = () => {

    const { user } = useContext(AuthContext); // Get user from AuthContext

    const API_URL = import.meta.env.VITE_API_URL;

    const [tipoFiltro, setTipoFiltro] = useState('Todas');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null); // { key: 'dataKey', direction: 'ascending' | 'descending' }
    const [selectedRows, setSelectedRows] = useState([]); // Estado para las filas seleccionadas
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); // 1 para mensajes normales, 2 para mensajes de confirmacion (opciones de aceptar o cancelar)
    const [data, setData] = useState([]);
    const [selectedYear, setSelectedYear] = useState(''); // State for selected year
    const [selectedPeriod, setSelectedPeriod] = useState(''); // State for selected period
    const [isLoading, setIsLoading] = useState(true); // Add isLoading state

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    useEffect(() => {
        const fetchSolicitudes = async () => {
            setIsLoading(true); // Set loading to true before fetching
            try {
            const response = await axios.get(`${API_URL}/solicitudes/historial`, {
                withCredentials: true,
            });
            const result = response.data;

            const solicitudesFormateadas = result.map(s => ({
                id: s.id,
                tipo: s.tipo,
                carne: s.carne_estudiante,
                estado: s.estado,
                estudiante: s.nombre_estudiante,
                curso: s.curso_matricular,
                periodo: s.periodo,  // usar periodo directamente
                año: s.anho          // usar año directamente
            }));

            setData(solicitudesFormateadas);
          
            } catch (error) {
            console.error("Error al cargar las solicitudes:", error);
            setData([]); // Clear data on error
            } finally {
                setIsLoading(false); // Set loading to false after fetching or error
            }
        };

        fetchSolicitudes();
        }, [API_URL]); // Added API_URL to dependency array
    
    const headers = [
        { name:'Tipo', key: 'tipo' },
        { name: 'Estudiante', key: 'estudiante' },
        { name: 'Carné', key: 'carne' },
        { name: 'Curso a levantar / Matricular', key: 'curso'},
        { name: 'Año', key: 'año'},
        { name: 'Periodo', key: 'periodo'},
        { name: 'Estado', key: 'estado'}
    ];

    const yearOptions = useMemo(() => {
            const options = [];
            const fallbackStartYear = 2020; // Example fallback
            const endYear = Math.max(new Date().getFullYear(), 2025);
            for (let year = fallbackStartYear; year <= endYear; year++) {
                options.push(year);
            }
            return options.sort((a, b) => b - a); // Show most recent years first
        }, [user]);
    

    const filteredData = useMemo(() => {
        return data.filter(row => {
            const term = searchTerm.toLowerCase();
            const matchesSearch = (
                row.tipo.toLowerCase().includes(term) ||
                row.estudiante.toLowerCase().includes(term) ||
                row.carne.toLowerCase().includes(term) ||
                (row.año && row.año.toString().toLowerCase().includes(term)) || // Added check for row.año
                (row.periodo && row.periodo.toString().toLowerCase().includes(term)) || // Added check for row.periodo
                row.estado.toLowerCase().includes(term)
            );

            const matchesTipo =
                tipoFiltro === 'Todas' || row.tipo.toLowerCase() === tipoFiltro.toLowerCase();

            // Add year and period filters
            const matchesYear = selectedYear === '' || (row.año && row.año.toString() === selectedYear);
            const matchesPeriod = selectedPeriod === '' || (row.periodo && row.periodo.toString() === selectedPeriod);

            return matchesSearch && matchesTipo && matchesYear && matchesPeriod;
        });
    }, [data, searchTerm, tipoFiltro, selectedYear, selectedPeriod]);

    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedRows(selectedData);
    }, []);

    const handleDelete = async () => {
        try {
            const selectedSolicitudes = selectedRows.map(solicitud => solicitud.id);

            await axios.delete(`${API_URL}/solicitudes/asistente/eliminar`, {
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

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}>
            <td>{row.tipo}</td>
            <td>{row.estudiante}</td>
            <td>{row.carne}</td>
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

    return (
        <div className="historial-container">
            <div className="historial-header">
                <h1 className="historial-title">Historial de solicitudes</h1>
                <PiTrashSimpleBold className="historial-icon" onClick={handleTrashClick} />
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
                                <option value=""> Año </option> {/* Changed to value="" for "All Years" */}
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
                                <option value="">Periodo</option> {/* Changed to value="" for "All Periods" */}
                                {["Semestre I", "Semestre II", "Verano"].map((periodo, index) => (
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
                isLoading={isLoading} // Pass isLoading prop
            />
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => setModalMensaje('')}
                onConfirm={async () => {await handleDelete();}}
            />
        </div>
    );
};

export default Historial;