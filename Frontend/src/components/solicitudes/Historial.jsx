import React, { useState } from 'react';
import './Historial.css';
import { PiTrashSimpleBold } from "react-icons/pi";

const Historial = () => {

    const handleTrashClick = async() => {

    };

    const handleSearchChange = (event) => {
        const searchValue = event.target.value.toLowerCase();

    };

    return (
        <div className="historial-container">
            <div className="historial-header">
                <h1 className="historial-title">Historial de solicitudes</h1>
                <PiTrashSimpleBold className="historial-icon" onClick={handleTrashClick} />
            </div>
            <div className="historial-search">
                <p className='tipo-solicitud'>Todas</p>
                <p className='tipo-solicitud'>Levantamientos de requisitos</p>
                <p className='tipo-solicitud'>Inclusiones</p>
                <input
                    type="text"
                    placeholder="Buscar curso"
                    className="historial-search-input"
                    onChange={handleSearchChange}
                />
            </div>
            <div className="historial-data">
                <h3>probando</h3>
            </div>
        </div>
    );
};

export default Historial;