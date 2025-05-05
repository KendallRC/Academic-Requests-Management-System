import React from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineEdit } from "react-icons/md";
import './Perfil.css';

const Perfil = () => {
    return (
        <div className="perfil-container">
            <div className="perfil-header">
                <div className="perfil-header-left">
                    <h1 className='perfil-title'>Perfil</h1>
                </div>
                <div className="perfil-header-right">
                    <MdOutlineEdit className="perfil-header-icon" />
                </div>
            </div>
            <div className="perfil-data">
                <div className="perfil-field">
                    <label className="perfil-label">Nombre</label>
                    <input className="perfil-input"
                        type="text"
                        id="nombre"
                        name="nombre"
                        value="Joselyn"
                        disabled/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Apellidos</label>
                    <input className="perfil-input"
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value="Montero Rodríguez"
                        disabled/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Carnet</label>
                    <input className="perfil-input"
                        type="number"
                        id="carnet"
                        name="carnet"
                        value="2022136356"
                        disabled/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Correo</label>
                    <input className="perfil-input"
                        type="email"
                        id="email"
                        name="email"
                        value="josmontero@estudiantec.cr"
                        disabled/>
                </div>
                <div className="perfil-field">
                    <label className="perfil-label">Contraseña</label>
                    <input className="perfil-input"
                        type="password"
                        id="contraseña"
                        name="contraseña"
                        value=""
                        disabled/>
                </div>
            </div>
        </div>
    );
};

export default Perfil;