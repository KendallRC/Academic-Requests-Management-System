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
    const [isLoading, setIsLoading] = useState(true); 
    const [isLoadingReporte, setIsLoadingReporte] = useState(false); 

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
                curso_levantar: s.curso_levantar ?? '',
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
        { name: 'Curso a Matricular', key: 'curso'},
        { name: 'Curso a Levantar', key: 'curso_levantar'},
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

    const handleDescargarReporte = () => {
        if (filteredData.length === 0) {
            setModalTipo(1); // Use existing type for simple message
            setModalMensaje('No hay datos para generar el reporte.');
            return;
        }
        // Set modal for format selection
        setModalTipo(9); // Assign a new modal type (e.g., 9 for report format selection)
        setModalMensaje('Seleccione el formato del reporte que desea descargar:');
    };

    const executeExport = async (format) => {
        if (filteredData.length === 0 && (format === 'pdf_local' || format === 'excel_local')) {
            // This case is for local generation if you ever re-introduce it.
            // For now, API calls don't strictly need filteredData on the client if the backend generates from DB.
            // However, if the backend expects filter parameters, they would need to be sent.
            setModalTipo(1);
            setModalMensaje('No hay datos para generar el reporte.');
            return;
        }
        let successMessage = '';
        let pdfDownloaded = false;
        let excelDownloaded = false;

        try {
            setIsLoadingReporte (true);
            if (format === 'pdf') {
                const response = await axios.get(`${API_URL}/reporte/pdf`, {
                    responseType: 'blob', // Important for file downloads
                    withCredentials: true,
                });
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                const contentDisposition = response.headers['content-disposition'];
                let fileName = 'reporte_solicitudes.pdf'; // Default filename
                if (contentDisposition) {
                    const fileNameMatch = contentDisposition.match(/filename="?(.+)"?/i);
                    if (fileNameMatch && fileNameMatch.length === 2)
                        fileName = fileNameMatch[1];
                }
                link.setAttribute('download', fileName);
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
                window.URL.revokeObjectURL(url);
                pdfDownloaded = true;
            }

            if (format === 'excel') {
                const response = await axios.get(`${API_URL}/reporte/excel`, {
                    responseType: 'blob', // Important for file downloads
                    withCredentials: true,
                });
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                const contentDisposition = response.headers['content-disposition'];
                let fileName = 'reporte_solicitudes.xlsx'; // Default filename
                if (contentDisposition) {
                    const fileNameMatch = contentDisposition.match(/filename="?(.+)"?/i);
                    if (fileNameMatch && fileNameMatch.length === 2)
                        fileName = fileNameMatch[1];
                }
                link.setAttribute('download', fileName);
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
                window.URL.revokeObjectURL(url);
                excelDownloaded = true;
            }

            if (pdfDownloaded && excelDownloaded) {
                successMessage = 'Descarga de reportes PDF y Excel iniciada.';
            } else if (pdfDownloaded) {
                successMessage = 'Descarga de reporte PDF iniciada.';
            } else if (excelDownloaded) {
                successMessage = 'Descarga de reporte Excel iniciada.';
            } else {
                successMessage = 'No se seleccionó un formato de reporte válido.';
            }

        } catch (error) {
            console.error("Error al descargar el reporte desde el API:", error);
            successMessage = 'Error al generar o descargar el reporte.';
            setModalTipo(1); // Show error message
            setModalMensaje(successMessage);
            return; // Exit early on error

        } finally {
            setIsLoadingReporte (false);
        }

        setModalTipo(1); // Show success message
        setModalMensaje(successMessage);
    };


    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}>
            <td>{row.tipo}</td>
            <td>{row.estudiante}</td>
            <td>{row.carne}</td>
            <td>{row.curso}</td>
            <td>{row.curso_levantar}</td>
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
            {isLoadingReporte && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
            <div className="historial-header">
                <h1 className="historial-title">Historial de solicitudes</h1>
                <div className='historial-buttons'>
                    <button 
                        className='historial-descargar-reporte  progra-save-btn'
                        onClick={handleDescargarReporte} // Add onClick handler
                    >
                        Descargar Reporte
                    </button>
                    <PiTrashSimpleBold className="historial-icon" onClick={handleTrashClick} />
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
                onClose={() => {
                    setModalMensaje('');
                    setModalTipo(''); // Reset modal type on close
                }}
                onConfirm={async (actionOrFormat) => { // actionOrFormat can be 'pdf', 'excel', or 'both'
                    if (modalTipo === 2) { 
                        await handleDelete();
                        // handleDelete should manage its own success/failure messages and modal state
                    } else if (modalTipo === 9) {
                        if (actionOrFormat && ['pdf', 'excel', 'both'].includes(actionOrFormat)) {
                            executeExport(actionOrFormat);
                            // executeExport sets modalTipo=1 and a new message, so no need to reset here.
                        } else {
                            // If no valid format is chosen (e.g., modal closed via 'X' or unexpected state)
                            setModalMensaje('');
                            setModalTipo('');
                        }
                    } else {
                        // Default behavior for other modal types if any, or if onConfirm is called unexpectedly
                        setModalMensaje('');
                        setModalTipo('');
                    }
                }}
            />
        </div>
    );
};

export default Historial;