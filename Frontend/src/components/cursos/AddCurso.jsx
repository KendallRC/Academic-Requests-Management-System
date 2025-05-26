import React, { useState, useEffect, useCallback  } from 'react';
import './AddCurso.css';
import ModalMessage from '../../pages/ModalMessage';
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';
import Select from 'react-select'; // para cargarlos desde la bd hay que usar react-select/async

const AddCurso = () => {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState('');
    const [codigo, setCodigo] = useState('');
    const [cursosIndispensables, setCursosIndispensables] = useState([]);
    const [cursosLevantamiento, setCursosLevantamiento] = useState([]);

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const originalOptions = [
        { codigo: 'PI5401', nombre: 'Simulación Industrial'},
        { codigo: 'PI4307', nombre: 'Control de Calidad'},
        { codigo: 'PI4303', nombre: 'Control de Producción'},
        { codigo: 'PI5601', nombre: 'Diagnóstico Industrial'},
        { codigo: 'PI4505', nombre: 'Análisis Económico'},
        { codigo: 'PI3501', nombre: 'Costos Industriales I'}
    ];

    const options = originalOptions.map(opt => ({
        value: opt.codigo,
        label: opt.nombre + " - " + opt.codigo
    }));

    const save = async () => {
        // Validar que nombre y código no estén vacíos (ni solo espacios)
        if (nombre.trim() === '' || codigo.trim() === '') {
            setModalTipo(1);
            setModalMensaje('Por favor, complete los campos de nombre y código.');
            return;
        }
        try {
            // Guardar cambios en bd
            // Si se guardan bien:
            setModalTipo(1);
            setModalMensaje('Curso guardado exitosamente.');
            setIsSaved(true);

            // Si no:
            //setModalTipo(1);
            //setModalMensaje('Ocurrió un error al guardar el curso, por favor intente de nuevo.');

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al guardar el curso.');
        }
    };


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
                <div className='add-curso-options'>
                    <div className='add-curso-option'>
                        <h3 className='add-curso-h3'>Curso indispensable</h3>
                        <Select className='add-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            //loadOptions ={} AsyncSelect react-select/async
                            options={options}
                            closeMenuOnSelect={false}
                            value={cursosIndispensables}
                            onChange={(selected)=>setCursosIndispensables(selected)}
                        />
                    </div>
                    <div className='add-curso-option'>
                        <h3 className='add-curso-h3'>Posibilidad de levantamiento</h3>
                        <Select className='add-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            options={options}
                            closeMenuOnSelect={false}
                            value={cursosLevantamiento}
                            onChange={(selected)=>setCursosLevantamiento(selected)}
                        />
                    </div>
                </div>
                <div className="add-curso-save-container">
                    <button className="add-curso-save-btn" onClick={save}>
                        Guardar curso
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
                        navigate('/cursos');
                    }
                }}
            />
        </div>
    );
};

export default AddCurso;