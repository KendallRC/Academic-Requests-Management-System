import React, { useState, useEffect } from 'react';
import './AddUsuarios.css';
import axios from 'axios';
import ModalMessage from '../../pages/ModalMessage';
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';

const AddUsuarios = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [carne, setCarne] = useState('');
    const [correo, setCorreo] = useState('');

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const save = async () => {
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
        try {
            setIsLoading (true);

            const response = await axios.post(`${API_URL}/usuarios/crear_usuario`,
                {
                    nombre: nombre,
                    apellido: apellidos,
                    email: correo,
                    carne: carne
                },
                {
                    withCredentials: true
                }
            );

            setModalTipo(1);
            setModalMensaje('Usuario guardado exitosamente.');
            setIsSaved(true);
        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al guardar el usuario.');
        } finally {
            setIsLoading (false);
        }
    };


    return (
        <div className="add-usuario-container">
            <div className="add-usuario-header">
                <Link to={'/usuarios'} className="add-usuario-icon-link">
                    <IoIosArrowBack className="add-usuario-header-icon" />
                </Link>
                <h1 className='add-usuario-title'>Agregar usuario</h1>
            </div>
            <div className="add-usuario-data">
                {isLoading && (
                    <div className="loading-overlay">
                        <div className="loading-spinner"></div>
                    </div>
                )}

                <div className="add-usuario-field">
                    <label className="add-usuario-label">Nombre</label>
                    <input className="add-usuario-input"
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}/>
                </div>
                <div className="add-usuario-field">
                    <label className="add-usuario-label">Apellidos</label>
                    <input className="add-usuario-input"
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value={apellidos}
                        onChange={(e) => setApellidos(e.target.value)}/>
                </div>
                <div className="add-usuario-field">
                    <label className="add-usuario-label">Carne</label>
                    <input className="add-usuario-input"
                        type="text"
                        id="carne"
                        name="carne"
                        value={carne}
                        onChange={(e) => setCarne(e.target.value)}/>
                </div>
                <div className="add-usuario-field">
                    <label className="add-usuario-label">Correo</label>
                    <input className="add-usuario-input"
                        type="text"
                        id="correo"
                        name="correo"
                        placeholder='Correo @estudiantec.cr'
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}/>
                </div>
                <div className="add-usuario-save-container">
                    <button className="add-usuario-save-btn" onClick={save}>
                        Crear usuario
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
            />
        </div>
    );
};

export default AddUsuarios;