import React, { useState, useMemo, useCallback, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useNavigate and useLocation
import './Historial.css';
import { PiTrashSimpleBold } from "react-icons/pi";

import { IoMdAdd } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import ModalMessage from '../../pages/ModalMessage';
import Tabla from '../tabla/Tabla';

const periodos = [

    { id: 1, name: 'Semestre 2-2024', tipo: "levantamiento", periodo: '2025-1', inicio: '2025-01-25', fin: '2025-07-25' },
    { id: 2, name: 'Semestre 2-2024', tipo: "inclusion", periodo: '2025-2', inicio: '2025-08-01', fin: '2025-12-15' }
];


const HistorialEstudiante = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); 
    const [data, setData] = useState([]);
    const [tipoFiltro, setTipoFiltro] = useState('Todas');

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
                const response = await axios.get(`${API_URL}/solicitudes/historial/estudiante`, {
                    withCredentials: true
                });
            const result = response.data;

            const solicitudesFormateadas = result.map(s => ({
                id: s.id,
                tipo: s.tipo,
                estado: s.estado,
                curso: s.curso_levantar_matricular,
                periodo: s.periodo,
                año: s.anho
            }));

            setData(solicitudesFormateadas);

            } catch (error) {
            console.error("Error al cargar las solicitudes:", error);
            }
        };

        fetchSolicitudes();
        }, []);



    const headers = [
        { name:'Tipo', key: 'tipo' },
        { name: 'Curso a levantar / Matricular', key: 'curso'},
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

    const handleEdit = (solicitud) => {
        if (solicitud.tipo === "Levantamiento") {
            navigate(`/historialEstudiante/editLevantamiento/${solicitud.id}`, { state: { solicitudToEdit: solicitud } });
        } else if (solicitud.tipo === "Inclusión") {
            navigate(`/historialEstudiante/editInclusion/${solicitud.id}`, { state: { solicitudToEdit: solicitud } });
        }
    };

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}
            onDoubleClick={() => handleEdit(row)} // Double-click to edit
        >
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

    const handleModalConfirm = async (choice) => { 
        if (modalTipo === 2) { 
            await handleDelete(); 
        } else if (modalTipo === 4) { 
            if (choice === 'levantamiento') {
                navigate('/historialEstudiante/newLevantamiento');
            } else if (choice === 'inclusion') {
                navigate('/historialEstudiante/newInclusion');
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
                    row.periodo.toLowerCase().includes(term) ||
                    row.año.toString().toLowerCase().includes(term) ||
                    row.estado.toLowerCase().includes(term) ||
                    row.curso.toLowerCase().includes(term)
                );
    
                const matchesTipo =
                    tipoFiltro === 'Todas' || row.tipo.toLowerCase() === tipoFiltro.toLowerCase();
    
                return matchesSearch && matchesTipo;
            });
        }, [data, searchTerm, tipoFiltro]);



    return (
        <div className="historial-container">
            <div className="historial-header">
                <h1 className="historial-title">Solicitudes</h1>
                <div className="historial-header-icons">
                    <IoMdAdd  className="historial-icon" onClick={handleAddClick} />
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
                    onChange={(e) => {
                        
                    }}
                    selected={"Todas"}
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
                headers={headers}
                data={filteredData}
                renderRow={renderRow}
                withFilter={true}
                setData={setData}
                sortConfig={sortConfig}
                onRequestSort={requestSort}
                selectable={true}
                onSelectionChange={handleSelectionChange}
            />
            <ModalMessage
                tipo={modalTipo}
                data={periodos} // This prop might not be needed for these modal types
                mensaje={modalMensaje}
                onClose={closeModal}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
};

export default HistorialEstudiante;