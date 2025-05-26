import React, { useState, useCallback, useMemo } from 'react';
import './Usuarios.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { HiPlus } from "react-icons/hi";
import { LuDownload } from "react-icons/lu";
import Tabla from '../tabla/Tabla';
import ModalMessage from '../../pages/ModalMessage';
import { Link, useNavigate } from 'react-router-dom';

const Usuarios = () => {
    const navigate = useNavigate();

    const [data, setData] = useState([
        { nombre: 'Joselyn', apellidos: 'Montero Rodríguez', carnet: '2022136356', correo: 'josmontero@estudiantec.cr'  },
        { nombre: 'Mariana', apellidos: 'López Valverde', carnet: '2020143331', correo: 'marlopez@estudiantec.cr'  },
        { nombre: 'Jose Andrés', apellidos: 'Rodríguez Brenes', carnet: '2022932239', correo: 'josebrenes@estudiantec.cr'  },
        { nombre: 'Valeria', apellidos: 'Chacón Brenes', carnet: '2019419119', correo: 'valechacon@estudiantec.cr'  }
    ]);

    const headers = [
        { name: 'Nombre', key: 'nombre' },
        { name: 'Apellidos', key: 'apellidos' },
        { name: 'Carnet', key: 'carnet' },
        { name: 'Correo', key: 'correo' }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null); // { key: 'dataKey', direction: 'ascending' | 'descending' }
    const [selectedUsuarios, setSelectedUsuarios] = useState([]); // Estado para las filas seleccionadas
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
        return data.filter(row => {
            const term = searchTerm.toLowerCase();
            return (
                row.nombre.toLowerCase().includes(term) ||
                row.apellidos.toLowerCase().includes(term) ||
                row.carnet.toLowerCase().includes(term) ||
                row.correo.toLowerCase().includes(term)
            );
        });
    }, [data, searchTerm]);

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}
            onDoubleClick={() => handleDoubleClick(row)}
        >
            <td>{row.nombre}</td>
            <td>{row.apellidos}</td>
            <td>{row.carnet}</td>
            <td>{row.correo}</td>
        </tr>
    );

    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedUsuarios(selectedData);
    }, []);

    const handleDelete = async() => {
        try {
            // Guardar cambios en bd
            // Si se guardan bien:
            const selectedData = selectedUsuarios.map(usuario => usuario.correo);
            const newData = data.filter(item => !selectedData.includes(item.correo));
            setData(newData);
            setSelectedUsuarios([]);
            setModalTipo(1);
            if (selectedData.length > 1) setModalMensaje('Los usuarios fueron eliminados exitosamente.');
            else setModalMensaje(`El usuario fue eliminado exitosamente.`);

            // Si no:
            //setModalTipo(1);
            //setModalMensaje('Ocurrió un error al eliminar los usuarios, por favor intente de nuevo.');

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al eliminar los usuarios.');
        }
    };

    const handleTrashClick = async() => {
        if (selectedUsuarios.length === 0) {
            setModalTipo(1);
            setModalMensaje('Por favor seleccione al menos un usuario para eliminar.');
        } else{
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar los usuarios seleccionados?');
        }
    };

    const handleDoubleClick = (row) => {
        navigate('/usuarios/edit', { state: { usuario: row } });
    };

    return (
        <div className="usuarios-container">
            <div className="usuarios-header">
                <h1 className="usuarios-title">Usuarios</h1>
                <div className="usuarios-icons">
                    <PiTrashSimpleBold className="usuarios-icon" onClick={handleTrashClick}/>
                    <Link to={'/usuarios/add'} className="curso-icon-link">
                        <HiPlus className="usuarios-icon" />
                    </Link>
                    <LuDownload className="usuarios-icon"  />
                </div>
            </div>
            <div className='usuarios-data'>
                <input
                    type="text"
                    placeholder="Buscar usuario"
                    className="usuarios-search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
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

export default Usuarios;