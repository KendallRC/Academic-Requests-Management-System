import React, { useState, useEffect  } from 'react';
import axios from 'axios';
import './EditUsuarios.css';
import ModalMessage from '../../pages/ModalMessage';
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Select from 'react-select';

const EditUsuarios = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();
    const location = useLocation();
    const usuario = location.state?.usuario;

    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [carne, setCarne] = useState('');
    const [correo, setCorreo] = useState('');
    const [rol, setRol] = useState('');

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const options = [
        //{ label: 'Administrador', value: 'Administrador' },
        { label: 'Estudiante', value: 'Estudiante' },
        { label: 'Asistente', value: 'Asistente' },
        { label: 'Profesora', value: 'Profesora' }
    ];

    useEffect(() => {
        if (usuario) {
            setNombre(usuario.nombre || '');
            setApellidos(usuario.apellidos || '');
            setCarne(usuario.carne || '');
            setCorreo(usuario.correo || '');
            const rolInicial = options.find(opt => opt.value === usuario.rol);
            setRol(rolInicial || '');
        } else {
            setModalTipo(1);
            setModalMensaje('Error cargando la información del usuario.');
        }
    }, [usuario]);

    const save = async () => {
        try {
            const roles = await axios.get(`${API_URL}/usuarios/roles`, {
                withCredentials: true
            });

            const rolId = roles.data.find(r => r.descripcion === rol.label)?.id;
            if (!rolId) {
                throw new Error(`Rol '${rol}' no encontrado en la lista de roles disponibles`);
            }

            const response = await axios.put(
                `${API_URL}/usuarios/${carne}`,
                {
                    nombre: nombre,
                    apellidos: apellidos,
                    email: correo,
                    rol: rolId,
                    },
                    {
                    withCredentials: true,  // Muy importante para enviar cookies
                    headers: { 'Content-Type': 'application/json' },
                    }
                );

            if (response.status !== 200) {
                setModalTipo(1);
                setModalMensaje('Ocurrió un error modificando la información del usuario, por favor intente de nuevo.');
                return;
            }

            setModalTipo(1);
            setModalMensaje('La información del usuario se modificó exitosamente.');
            setIsSaved(true);

        } catch (err) {
            console.error (err);
            setModalTipo(1);
            setModalMensaje('Error al modificar la información del usuario el usuario.');
        }
    };

    const saveClick = async () => {
        // Validar que los estacios no estén vacíos (ni solo espacios)
        if (nombre.trim() === '' || apellidos.trim() === '' || carne.trim() === '' || correo.trim() === '') {
            setModalTipo(1);
            setModalMensaje('Por favor, complete todos los campos.');
            return;
        }
        if (!correo.endsWith('@estudiantec.cr')) {
            setModalTipo(1);
            setModalMensaje('El correo debe ser del dominio @estudiantec.cr.');
            return;
        }
        setModalTipo(2);
        setModalMensaje('¿Está seguro de que desea continuar con la edición del usuario?');
    };


    return (
        <div className="add-curso-container">
            <div className="add-curso-header">
                <Link to={'/usuarios'} className="add-curso-icon-link">
                    <IoIosArrowBack className="add-curso-header-icon" />
                </Link>
                <h1 className='add-curso-title'>Editar información de usuario</h1>
            </div>
            <div className="add-curso-data">
                <div className="add-curso-field">
                    <label className="add-curso-label">Nombre</label>
                    <input className="add-curso-input"
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}/>
                </div>
                <div className="add-curso-field">
                    <label className="add-curso-label">Apellidos</label>
                    <input className="add-curso-input"
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value={apellidos}
                        onChange={(e) => setApellidos(e.target.value)}/>
                </div>
                <div className="add-curso-field">
                    <label className="add-curso-label">Carne</label>
                    <input className="add-curso-input"
                        type="text"
                        id="carne"
                        name="carne"
                        value={carne}
                        onChange={(e) => setCarne(e.target.value)}/>
                </div>
                <div className="add-curso-field">
                    <label className="add-curso-label">Correo</label>
                    <input className="add-curso-input"
                        type="text"
                        id="correo"
                        name="correo"
                        placeholder='Correo @estudiantec.cr'
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}/>
                </div>
                <div className="add-curso-field">
                    <label className="add-curso-label">Rol</label>
                    <Select className='progra-select'
                            options={options}
                            closeMenuOnSelect={true}
                            value={rol}
                            onChange={(selected)=>setRol(selected)}
                        />
                </div>
                <div className="add-curso-save-container">
                    <button className="add-curso-save-btn" onClick={saveClick}>
                        Guardar cambios
                    </button>
                </div>
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    setModalMensaje('');
                    if (isSaved){
                        setIsSaved(false);
                        navigate('/usuarios');
                    }
                }}
                onConfirm={async (newGroup) => {
                    await save ();
                }}
            />
        </div>
    );
};

export default EditUsuarios;