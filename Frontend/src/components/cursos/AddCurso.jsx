import React, { useState, useEffect, useCallback  } from 'react';
import './AddCurso.css';
import ModalMessage from '../../pages/ModalMessage';
import Tabla from '../tabla/Tabla';
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';


const AddCurso = () => {
    const [nombre, setNombre] = useState('');
    const [codigo, setCodigo] = useState('');

    return (
        <div className="add-curso-container">
            <div className="add-curso-header">
                <Link to={'/cursos'} className="add-curso-icon-link">
                    <IoIosArrowBack className="add-curso-header-icon" />
                </Link>
                <h1 className='add-curso-title'>Agregar curso</h1>
            </div>
            <div className="add-curso-data">
                <div className="add-curso-field">
                    <label className="add-curso-label">Nombre</label>
                    <input className="add-curso-input"
                        type="text"
                        id="nombre curso"
                        name="nombre curso"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}/>
                </div>
                <div className="add-curso-field">
                    <label className="add-curso-label">Código</label>
                    <input className="add-curso-input"
                        type="text"
                        id="codigo curso"
                        name="codigo curso"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}/>
                </div>
            </div>
        </div>
    );
};

export default AddCurso;