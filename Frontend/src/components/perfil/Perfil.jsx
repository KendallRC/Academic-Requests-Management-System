import React, { useState, useEffect  } from 'react';
import axios from 'axios';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineEdit } from "react-icons/md";
import './perfil.css';
import ModalMessage from '../../pages/ModalMessage';

const Perfil = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [isEditing, setIsEditing] = useState(false);
    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [carnet, setCarnet] = useState('');
    const [correo, setCorreo] = useState('');
    const [contraseña, setContraseña] = useState('');
    const [confirmarContraseña, setConfirmarContraseña] = useState('');
    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState(''); // 1 para mensajes normales, 2 para mensajes de confirmacion (opciones de aceptar o cancelar)
    const [showPassword, setShowPassword] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const [datosOriginales, setDatosOriginales] = useState({
        nombre: '',
        apellidos: '',
        carnet: '',
        correo: '',
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading (true);
                const response = await axios.get(`${API_URL}/login/me`, {
                    withCredentials: true
                });

                const result = response.data;
                setNombre (result.nombre);
                setApellidos(result.apellido);
                setCarnet(result.carne);
                setCorreo(result.email);

                setDatosOriginales({
                    nombre: result.nombre,
                    apellidos: result.apellido,
                    carnet: result.carne,
                    correo: result.email,
                });
            } catch (error) {
                setModalTipo(1);
                setModalMensaje("Error al cargar la información del usuario:", error,". Por favor intente de nuevo.")
                console.error("Error al cargar la información del usuario:", error);
            } finally {
                setIsLoading (false);
            }
        };

        fetchData();
        }, []);

    const hayCambios = () => {
        return (
            nombre !== datosOriginales.nombre ||
            apellidos !== datosOriginales.apellidos ||
            contraseña !== '' ||
            confirmarContraseña !== ''
        );
    };

    const save = async () => {
        if (hayCambios()){
            if (nombre=='' || apellidos==''){
                setModalTipo(1);
                setModalMensaje('Los campos de nombre y apellidos no pueden estar vacíos.');
            } else {
                setModalTipo(2);
                setModalMensaje('¿Está seguro de que desea continuar con la modificación?');
            }
        } else {
            setModalTipo(1);
            setModalMensaje('No hay cambios que guardar.');
        }
    };

    const handleSave = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`${API_URL}/usuarios/update_perfil`, {
                params: {
                    nombre: nombre,
                    apellido: apellidos,
                    password: contraseña
                },
                withCredentials: true
            });

            setIsEditing(false);
            setDatosOriginales({
                nombre,
                apellidos,
                carnet,
                correo
            });
            setContraseña('');
            setConfirmarContraseña('');
            setModalTipo(1);
            setModalMensaje('Cambios guardados exitosamente.');

        } catch (err) {
            const mensaje = err.response?.data?.message || 'Error al actualizar el perfil.';
            setModalTipo(1);
            setModalMensaje(mensaje);
        } finally {
            setIsLoading (false);
        }
    };

    const confirmAction = async () => {
        if (hayCambios()){
            setModalTipo(2);
            setModalMensaje('Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?');
        } else{
            setIsEditing(false);
        }
    }

    const dontSave = async () => {
        setNombre(datosOriginales.nombre);
        setApellidos(datosOriginales.apellidos);
        setCarnet(datosOriginales.carnet);
        setCorreo(datosOriginales.correo);
        setContraseña('');
        setConfirmarContraseña('');
        setIsEditing(false);
    }

    const handleModalConfirm = async () => {
        if (modalMensaje == "Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?"){
            await dontSave ();
        } else {
            await handleSave ();
        }
    }

    return (
        <div className="perfil-container">
            {isLoading && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
            <div className="perfil-header">
                <div className="perfil-header-left">
                    {isEditing && (
                        <IoIosArrowBack
                            className="perfil-header-icon-back"
                            onClick={confirmAction}
                            title="Cancelar edición"
                        />
                    )}
                    <h1 className='perfil-title'>{isEditing ? 'Editar información de perfil' : 'Perfil'}</h1>
                </div>
                <div className="perfil-header-right">
                    {!isEditing && (
                        <MdOutlineEdit
                            className="perfil-header-icon"
                            onClick={() => setIsEditing(true)}
                            title="Editar perfil"
                        />
                    )}
                </div>
            </div>
            <div className="perfil-data">
                <div className="perfil-field">
                    <label className="perfil-label">Nombre</label>
                    <input className="perfil-input"
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        disabled={!isEditing}/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Apellidos</label>
                    <input className="perfil-input"
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value={apellidos}
                        onChange={(e) => setApellidos(e.target.value)}
                        disabled={!isEditing}/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Carnet</label>
                    <input className="perfil-input"
                        type="text"
                        id="carnet"
                        name="carnet"
                        value={carnet}
                        disabled/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Correo</label>
                    <input className="perfil-input"
                        type="email"
                        id="email"
                        name="email"
                        value={correo}
                        disabled/>
                </div>
                <div className="perfil-field-password ">
                    <label className="perfil-label">Contraseña</label>
                    <input className="perfil-input"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        id="contraseña"
                        name="contraseña"
                        value={contraseña}
                        onChange={(e) => setContraseña(e.target.value)}
                        disabled={!isEditing}/>
                    <button
                        type="button"
                        className="eye-toggle-perfil"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Mostrar u ocultar contraseña"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {isEditing && (
                    <div className="perfil-field-password ">
                        <label className="perfil-label">Confirmar contraseña</label>
                        <input className="perfil-input"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            required
                            id="contraseña"
                            name="contraseña"
                            value={confirmarContraseña}
                            onChange={(e) => setConfirmarContraseña(e.target.value)}
                            disabled={!isEditing}/>
                        <button
                            type="button"
                            className="eye-toggle-perfil"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label="Mostrar u ocultar contraseña"
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                )}
            </div>
            {isEditing && (
                <div className="perfil-save-container">
                    <button className="perfil-save-btn" onClick={save}>
                        Guardar cambios
                    </button>
                </div>
            )}
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={async () => {
                    setModalMensaje('');
                    if (modalMensaje === "Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?") {
                        await dontSave();
                    }
                }}
                onConfirm={async () => {
                    await handleModalConfirm();
                }}
            />
        </div>
    );
};

export default Perfil;