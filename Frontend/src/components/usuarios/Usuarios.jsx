import React, { useState, useCallback, useMemo, useEffect} from 'react';
import axios from 'axios';
import './Usuarios.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { HiPlus } from "react-icons/hi";
import { LuDownload } from "react-icons/lu";
import Tabla from '../tabla/Tabla';
import ModalMessage from '../../pages/ModalMessage';
import { Link, useNavigate } from 'react-router-dom';

const Usuarios = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(true); // Add isLoading state
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null); // { key: 'dataKey', direction: 'ascending' | 'descending' }
    const [selectedUsuarios, setSelectedUsuarios] = useState([]); // Estado para las filas seleccionadas
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); // 1 para mensajes normales, 2 para mensajes de confirmacion (opciones de aceptar o cancelar)
    const [data, setData] = useState([]);

    const [isLoadingOption, setIsLoadingOption] = useState(false);

    const fetchUsuarios = async () => {
        try {
            setIsLoading(true); // Set loading to true before fetching
            const response = await axios.get(`${API_URL}/usuarios/`, {
                        withCredentials: true
                    });
            const result = response.data;

            const solicitudesFormateadas = result.map(s => ({
                nombre: s.nombre,
                apellidos: s.apellido,
                carne: s.carne,
                correo: s.email,
                rol: s.rol || 'Desconocido'
            }));

            setData(solicitudesFormateadas);
        } catch (error) {
            console.error("Error al cargar los usuarios:", error);
            setData([]); // Clear data on error
        } finally {
            setIsLoading(false); // Set loading to false after fetching or error
        }
    };

    useEffect(() => {
        fetchUsuarios();
    }, [API_URL]);


    const headers = [
        { name: 'Nombre', key: 'nombre' },
        { name: 'Apellidos', key: 'apellidos' },
        { name: 'Carné', key: 'carne' },
        { name: 'Correo', key: 'correo' },
        { name: 'Rol', key: 'rol' }
    ];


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
                row.carne.toLowerCase().includes(term) ||
                row.correo.toLowerCase().includes(term) ||
                row.rol.toLowerCase().includes(term)
            );
        });
    }, [data, searchTerm]);

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}
            onDoubleClick={() => handleDoubleClick(row)}
        >
            <td>{row.nombre}</td>
            <td>{row.apellidos}</td>
            <td>{row.carne}</td>
            <td>{row.correo}</td>
            <td>{row.rol}</td>
        </tr>
    );

    const handleSelectionChange = useCallback((selectedData) => {
        setSelectedUsuarios(selectedData);
    }, []);

    const handleDelete = async() => {
        try {
            const selectedData = selectedUsuarios.map(usuario => usuario.carne);

            // Enviar peticiones DELETE al backend por cada usuario
            setIsLoadingOption (true);
            await axios.delete(`${API_URL}/usuarios/`, {
                data: {
                    carne_usuarios: selectedData
                },
                withCredentials: true
            });

            console.log(selectedData)

            const newData = data.filter(item => !selectedData.includes(item.carne));
            setData(newData);
            setSelectedUsuarios([]);
            setModalTipo(1);
            if (selectedData.length > 1) setModalMensaje('Los usuarios fueron eliminados exitosamente.');
            else setModalMensaje(`El usuario fue eliminado exitosamente.`);

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Ocurrió un error al eliminar los usuarios, por favor intente de nuevo.');
        } finally {
            setIsLoadingOption (false);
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

    const handleUploadFile = async() => {
        setModalTipo(5);
        setModalMensaje('Agregar usuarios desde archivo excel');
    }

    const handleFileUploadResult = ({ success, error }) => {
        if (success) {
            setModalTipo(1); // Modal tipo mensaje simple
            setModalMensaje('Archivo subido correctamente.');
        } else {
            setModalTipo(1);
            setModalMensaje(`Error al subir el archivo : ${error}, por favor intente de nuevo`);
        }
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
                    <LuDownload className="usuarios-icon" onClick={handleUploadFile} />
                </div>
            </div>
            <div className='usuarios-data'>
                {isLoadingOption && (
                    <div className="loading-overlay">
                        <div className="loading-spinner"></div>
                    </div>
                )}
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
                    isLoading={isLoading}
                />
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    setModalMensaje('');
                    fetchUsuarios();
                }}
                onFileUploadResult={handleFileUploadResult}
                onConfirm={async () => {await handleDelete();}}
            />
        </div>
    );
};

export default Usuarios;