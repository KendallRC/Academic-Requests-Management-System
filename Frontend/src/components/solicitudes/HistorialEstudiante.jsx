import React, { useState, useMemo, useCallback  } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Historial.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoMdAdd } from "react-icons/io";
import ModalMessage from '../../pages/ModalMessage';
import Tabla from '../tabla/Tabla';

const HistorialEstudiante = () => {
    const navigate = useNavigate(); // Initialize useNavigate
    const [data, setData] = useState([
        // Data as if viewed by the student themselves
        { id: 1, tipo: "Levantamiento", estado: 'Pendiente', curso: 'IC1802 INTRODUCCION A LA PROGRAMACION', fecha:'25-02-2025' },
        { id: 2, tipo: "Inclusión", estado: 'Pendiente', curso: 'IC2001 ARQUITECTURA DE COMPUTADORAS', fecha:'25-02-2025'},
        { id: 3, tipo: "Inclusión", estado: 'Pendiente', curso: 'IC2002 FUNDAMENTOS DE ORG. DE COMP.', fecha:'25-02-2025' },
        { id: 4, tipo: "Levantamiento", estado: 'Aprobada', curso: 'ISC3411 ADMINISTRACION DE PROYECTOS', fecha:'25-02-2025'},
        { id: 5, tipo: "Inclusión", estado: 'Rechazada', curso: 'IE3001 INVESTIGACION DE OPERACIONES', fecha:'25-02-2025'}
    ]);

    const headers = [
        { name:'Tipo', key: 'tipo' },
        { name: 'Curso a levantar/incluir', key: 'curso'},
        { name: 'Fecha', key: 'fecha'},
        { name: 'Estado', key: 'estado'}
    ];

    const [tipoFiltro, setTipoFiltro] = useState('Todas');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const requestSort = (key) => {
        let direction = 'ascending';
        const sortKey = typeof key === 'object' ? key.key : key;
        if (sortConfig && sortConfig.key === sortKey && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key: sortKey, direction });
    };

    const filteredData = useMemo(() => {
        return data.filter(row => {
            const term = searchTerm.toLowerCase();
            const matchesSearch = (
                row.tipo.toLowerCase().includes(term) ||
                row.curso.toLowerCase().includes(term) ||
                row.fecha.toLowerCase().includes(term) ||
                row.estado.toLowerCase().includes(term)
            );
            const matchesTipo =
                tipoFiltro === 'Todas' || row.tipo.toLowerCase() === tipoFiltro.toLowerCase();
            return matchesSearch && matchesTipo;
        });
    }, [data, searchTerm, tipoFiltro]);

    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedRows(selectedData);
    }, []);

    const handleDelete = async() => {
        try {
            const selectedSolicitudes= selectedRows.map(solicitud => solicitud.id);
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
        navigate('/historialEstudiante/new'); // Navigate to the new route
    };

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}>
            <td>{row.tipo}</td>
            <td>{row.curso}</td>
            <td>{row.fecha}</td>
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
                <h1 className="historial-title">Solicitudes</h1>
                <div className="historial-header-icons">
                    <IoMdAdd  className="historial-icon" onClick={handleAddClick} /> {/* Add onClick handler */}
                    <PiTrashSimpleBold className="historial-icon" onClick={handleTrashClick} />
                </div>
            </div>
            <div className="historial-search">
                <div className="tipo-solicitudes-group">
                    {['Todas', 'Levantamiento', 'Inclusión'].map((tipo) => (
                    <p
                        key={tipo}
                        className={`tipo-solicitud ${tipoFiltro === tipo ? 'activo' : ''}`}
                        onClick={() => setTipoFiltro(tipo)}
                    >
                        {tipo === 'Levantamiento' ? 'Levantamientos de requisitos' : tipo === 'Inclusión' ? 'Inclusiones' : 'Todas'}
                    </p>
                    ))}
                </div>

                <input
                    type="text"
                    placeholder="Buscar solicitud"
                    className="historial-search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="historial-data">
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
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => setModalMensaje('')}
                onConfirm={async () => {await handleDelete();}}
            />
        </div>
    );
};

export default HistorialEstudiante;