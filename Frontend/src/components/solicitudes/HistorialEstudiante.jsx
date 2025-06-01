import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useNavigate and useLocation
import './Historial.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoMdAdd } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import ModalMessage from '../../pages/ModalMessage';
import Tabla from '../tabla/Tabla';

const periodosSolicitud = {
    "levantamiento" : { inicio: '2025-1-25', fin: '2025-7-25' },
    "inclusion" : { inicio: '2025-1-25', fin: '2025-6-25' }
}

const periodos = [

    { id: 1, name: 'Semestre 2-2024', tipo: "levantamiento", periodo: '2025-1', inicio: '2025-01-25', fin: '2025-07-25' },
    { id: 2, name: 'Semestre 2-2024', tipo: "inclusion", periodo: '2025-2', inicio: '2025-08-01', fin: '2025-12-15' }
];


const HistorialEstudiante = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); 

    const [data, setData] = useState([
        { id: 1, tipo: "Levantamiento", estado: 'Pendiente', curso: 'IC1802 INTRODUCCION A LA PROGRAMACION', fecha:'25-02-2025', comentario: 'Necesito este curso para mi plan.' },
        { id: 2, tipo: "Inclusión", estado: 'Pendiente', curso: 'IC2001 ARQUITECTURA DE COMPUTADORAS', fecha:'25-02-2025', necesitaLevantar: 'si', requisitoALevantar: 'IC1802 INTRODUCCION A LA PROGRAMACION', situacionEspecial: 'Caso especial por plan de transición.'},
        { id: 3, tipo: "Inclusión", estado: 'Pendiente', curso: 'IC2002 FUNDAMENTOS DE ORG. DE COMP.', fecha:'25-02-2025', necesitaLevantar: 'no', requisitoALevantar: '', situacionEspecial: '' },
        { id: 4, tipo: "Levantamiento", estado: 'Aprobada', curso: 'ISC3411 ADMINISTRACION DE PROYECTOS', fecha:'25-02-2025', comentario: 'Requisito para proyecto de graduación.'},
        { id: 5, tipo: "Inclusión", estado: 'Rechazada', curso: 'IE3001 INVESTIGACION DE OPERACIONES', fecha:'25-02-2025', necesitaLevantar: 'no', requisitoALevantar: '', situacionEspecial: 'Rechazado por cupo.'}
    ]);
    const [filteredData, setFilteredData] = useState(data);


    const headers = [
        { name:'Tipo', key: 'tipo' },
        { name: 'Curso a levantar / Matricular', key: 'curso'},
        { name: 'Fecha', key: 'fecha'},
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
            <td>{row.fecha}</td>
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

    return (
        <div className="historial-container">
            <div className="historial-header">
                <h1 className="historial-title">Solicitudes</h1>
                <div className="historial-header-icons">
                    <IoMdAdd  className="historial-icon" onClick={handleAddClick} />
                    <PiTrashSimpleBold className="historial-icon" onClick={handleTrashClick} />
                </div>
            </div>
            <div className="levantamiento-search-container">
                <FaSearch className="levantamiento-search-icon" />
                <input
                    type="text"
                    placeholder="Buscar estudiante"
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
                headers={headers} // Use headers with Actions
                data={filteredData}
                renderRow={renderRow}
                withFilter={false}
                setData={setData} // setData is handled by the useEffect hook now
                sortConfig={sortConfig}
                selectable={true}
                onSelectionChange={handleSelectionChange}
            />
            <ModalMessage
                tipo={modalTipo}
                data={periodosSolicitud} // This prop might not be needed for these modal types
                mensaje={modalMensaje}
                onClose={closeModal}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
};

export default HistorialEstudiante;