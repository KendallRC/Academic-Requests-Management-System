import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import './Cursos.css';
import ModalMessage from '../../pages/ModalMessage';
import { PiTrashSimpleBold } from "react-icons/pi";
import { HiPlus } from "react-icons/hi";
import Tabla from '../tabla/Tabla';
import { Link, useNavigate } from 'react-router-dom';

const Cursos = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Add isLoading state

    useEffect(() => {
        const fetchSolicitudes = async () => {
            setIsLoading(true); // Set loading to true before fetching
            try {
            const response = await axios.get(`${API_URL}/curso/get_all`, {
                withCredentials: true,
            });

            const result = response.data;
            const solicitudesFormateadas = result.map(s => ({
                codigo: s.codigo,
                nombre: s.nombre,
                estado: s.estado ? 'Habilitado' : 'Deshabilitado',
            }));

            setData(solicitudesFormateadas);
            //setFilteredData(solicitudesFormateadas);
            } catch (error) {
            console.error("Error al cargar los cursos:", error);
            setData([]); // Clear data on error
            } finally {
                setIsLoading(false); // Set loading to false after fetching or error
            }
        };

        fetchSolicitudes();
        }, [API_URL]); // Added API_URL to dependency array

    const headers = [
        { name: 'Nombre', key: 'nombre' },
        { name: 'Código', key: 'codigo' },
        { name: 'Estado', key: 'estado' }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null); // { key: 'dataKey', direction: 'ascending' | 'descending' }
    const [selectedCursos, setSelectedCursos] = useState([]); // Estado para las filas seleccionadas
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); // 1 para mensajes normales, 2 para mensajes de confirmacion (opciones de aceptar o cancelar)

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const filteredData = useMemo(() => {
        const term = searchTerm.toLowerCase();
        let filtered = data.filter(row =>
            row.codigo.toLowerCase().includes(term) ||
            row.nombre.toLowerCase().includes(term) ||
            row.estado.toLowerCase().includes(term)
        );
        if (sortConfig !== null) {
            filtered.sort((a, b) => {
                let aValue = a[sortConfig.key];
                let bValue = b[sortConfig.key];
                // Comparar código numéricamente si es el campo 'codigo'
                if (sortConfig.key === 'codigo') {
                    const aNum = parseInt(aValue.replace(/\D/g, ''), 10);
                    const bNum = parseInt(bValue.replace(/\D/g, ''), 10);
                    return sortConfig.direction === 'ascending' ? aNum - bNum : bNum - aNum;
                }
                // Comparar texto (nombre, estado)
                if (typeof aValue === 'string' && typeof bValue === 'string') {
                    const comparison = aValue.localeCompare(bValue, 'es', { sensitivity: 'base' });
                    return sortConfig.direction === 'ascending' ? comparison : -comparison;
                }
                return 0;
            });
        }
        return filtered;
    }, [data, searchTerm, sortConfig]);

    const handleDelete = async() => {
        try {
            // Guardar cambios en bd
            // Si se guardan bien:
            const selectedCodigos = selectedCursos.map(curso => curso.codigo);

            console.log(selectedCodigos)

            await axios.delete(`${API_URL}/curso`, {
                data: {
                    codigos_cursos: selectedCodigos
                },
                withCredentials: true
            });

            const newData = data.filter(item => !selectedCodigos.includes(item.codigo));
            setData(newData);
            setSelectedCursos([]);
            setModalTipo(1);
            if (selectedCodigos.length > 1) setModalMensaje('Los cursos fueron eliminados exitosamente.');
            else setModalMensaje(`El curso ${selectedCodigos[0]} fue eliminado exitosamente.`);

            // Si no:
            //setModalTipo(1);
            //setModalMensaje('Ocurrió un error al eliminar los cursos, por favor intente de nuevo.');

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al eliminar los cursos.');
        }
    };

    const handleTrashClick = async() => {
        if (selectedCursos.length === 0) {
            setModalTipo(1);
            setModalMensaje('Por favor seleccione al menos un curso para eliminar.');
        } else{
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar los cursos seleccionados?');
        }
    };

    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedCursos(selectedData);
    }, []);

    const handleDoubleClick = (row) => {
        navigate('/cursos/edit', { state: { curso: row } });
    };

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}
            onDoubleClick={() => handleDoubleClick(row)}
        >
            <td>{row.nombre}</td>
            <td>{row.codigo}</td>
            <td className={`status-badge ${
                row.estado === 'Habilitado' ? 'status-habilitado' :
                row.estado === 'Deshabilitado' ? 'status-deshabilitado' : '' 
            }`}>
                {row.estado}
            </td>
        </tr>
    );

    return (
        <div className="curso-container">
            <div className="curso-header">
                <h1 className="curso-title">Cursos</h1>
                <div className="curso-icons">
                    <PiTrashSimpleBold className="curso-icon" onClick={handleTrashClick} />
                    <Link to={'/cursos/add'} className="curso-icon-link">
                        <HiPlus className="curso-icon" />
                    </Link>
                </div>
            </div>

            <input
                type="text"
                placeholder="Buscar curso"
                className="curso-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="curso-actions-container">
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

export default Cursos;