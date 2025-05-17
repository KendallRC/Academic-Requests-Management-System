import React, { useState, useEffect, useCallback  } from 'react';
import './Cursos.css';
import ModalMessage from '../../pages/ModalMessage';
import { PiTrashSimpleBold } from "react-icons/pi";
import { HiPlus } from "react-icons/hi";
import Tabla from '../tabla/Tabla';
import { Link, useNavigate } from 'react-router-dom';

const Cursos = () => {
    const [data, setData] = useState([
        { codigo: 'PI5401', nombre: 'Simulación Industrial', estado: 'Deshabilitado' },
        { codigo: 'PI4307', nombre: 'Control de Calidad', estado: 'Habilitado' },
        { codigo: 'PI4303', nombre: 'Control de Producción', estado: 'Habilitado' },
        { codigo: 'PI5601', nombre: 'Diagnóstico Industrial', estado: 'Deshabilitado' },
        { codigo: 'PI4505', nombre: 'Análisis Económico', estado: 'Habilitado' },
        { codigo: 'PI3501', nombre: 'Costos Industriales I', estado: 'Deshabilitado' }
    ]);

    const [filteredData, setFilteredData] = useState(data); // Estado para los datos filtrados
    const [selectedCursos, setSelectedCursos] = useState([]); // Estado para las filas seleccionadas
    const headers = ['Nombre', 'Código', 'Estado'];
    const withFilter = true;

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); // 1 para mensajes normales, 2 para mensajes de confirmacion (opciones de aceptar o cancelar)

    const handleSearchChange = (event) => {
        const searchValue = event.target.value.toLowerCase();
        const filtered = data.filter((row) =>
            row.codigo.toLowerCase().includes(searchValue) ||
            row.nombre.toLowerCase().includes(searchValue) ||
            row.estado.toLowerCase().includes(searchValue)
        );
        setFilteredData(filtered);
    };

    const handleDelete = async() => {
        try {
            // Guardar cambios en bd
            // Si se guardan bien:
            const selectedCodigos = selectedCursos.map(curso => curso.codigo);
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

    useEffect(() => {
        setFilteredData(data);
    }, [data]);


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

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}>
            <td>{row.nombre}</td>
            <td>{row.codigo}</td>
            <td className={`status-badge ${
                row.estado === 'Habilitado' ? 'status-enabled' :
                row.estado === 'Deshabilitado' ? 'status-disabled' : ''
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
                onChange={handleSearchChange} // Maneja el cambio en el input
            />
            <div className="curso-actions-container">
            <Tabla
                    headers={headers}
                    data={filteredData}
                    renderRow={renderRow}
                    withFilter={withFilter}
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

export default Cursos;