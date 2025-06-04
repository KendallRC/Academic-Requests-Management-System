import React, { useState, useEffect, useCallback  } from 'react';
import './AddCurso.css';
import axios from 'axios';
import ModalMessage from '../../pages/ModalMessage';
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';
import AsyncSelect from 'react-select/async';

const AddCurso = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [nombre, setNombre] = useState('');
    const [codigo, setCodigo] = useState('');
    const [cursosIndispensables, setCursosIndispensables] = useState([]);
    const [cursosLevantamiento, setCursosLevantamiento] = useState([]);
    const [originalOptions, setOriginalOptions] = useState([]);

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const fetchSolicitudes = async () => {
            try {
            const response = await axios.get(`${API_URL}/curso/get_all`, {
                withCredentials: true,
            });

            const result = response.data;
            const cursos = result.map(s => ({
                codigo: s.codigo,
                nombre: s.nombre,
            }));

            setOriginalOptions(cursos);
            //setFilteredData(solicitudesFormateadas);
            } catch (error) {
            console.error("Error al cargar los cursos:", error);
            }
        };

        fetchSolicitudes();
        }, []);

    const loadCursos = async (inputValue) => {
        try {
            const response = await axios.get(`${API_URL}/curso/get_all`, {
                withCredentials: true,
            });

            const cursos = response.data;
            // Filtro por nombre o código
            const filtered = cursos.filter(curso =>
                curso.nombre.toLowerCase().includes(inputValue.toLowerCase()) ||
                curso.codigo.toLowerCase().includes(inputValue.toLowerCase())
            );

            return filtered.map(curso => ({
                value: curso.codigo,
                label: `${curso.nombre} - ${curso.codigo}`
            }));
        } catch (error) {
            console.error('Error cargando cursos:', error);
            return [];
        }
    };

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

            await axios.post(`${API_URL}/curso`, 
                {
                    codigo: codigo,
                    nombre: nombre,
                    cursos_indispensables: cursosIndispensables.map(curso => curso.value),
                    cursos_levantables: cursosLevantamiento.map(curso => curso.value),
                }, 
                {
                    withCredentials: true
                }
            );

            setModalTipo(1);
            setModalMensaje('Curso guardado exitosamente.');
            setIsSaved(true);

            // Si no:
            //setModalTipo(1);
            //setModalMensaje('Ocurrió un error al guardar el curso, por favor intente de nuevo.');

        } catch (err) {
            const mensaje = err.response?.data?.message || 'Error al guardar el curso.';
            setModalTipo(1);
            setModalMensaje(mensaje);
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
                        <AsyncSelect className='add-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            loadOptions ={loadCursos}
                            defaultOptions
                            closeMenuOnSelect={false}
                            value={cursosIndispensables}
                            onChange={(selected)=>setCursosIndispensables(selected)}
                        />
                    </div>
                    <div className='add-curso-option'>
                        <h3 className='add-curso-h3'>Posibilidad de levantamiento</h3>
                        <AsyncSelect className='add-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            loadOptions ={loadCursos}
                            defaultOptions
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