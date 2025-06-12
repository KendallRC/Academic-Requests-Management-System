import React, { useState, useEffect, useCallback  } from 'react';
import axios from 'axios';
import './EditCurso.css';
import ModalMessage from '../../pages/ModalMessage';
import { IoIosArrowBack } from "react-icons/io";
import { PiTrashSimpleBold } from "react-icons/pi";
import { HiPlus } from "react-icons/hi";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AsyncSelect from 'react-select/async';

const EditCurso = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const location = useLocation();
    const curso = location.state?.curso;

    const [nombre, setNombre] = useState('');
    const [codigo, setCodigo] = useState('');
    
    const [estado, setEstado] = useState('');
    const [cursosIndispensables, setCursosIndispensables] = useState([]);
    const [cursosLevantamiento, setCursosLevantamiento] = useState([]);
    const [cursosInactivar, setCursosInactivar] = useState([]);
    const [grupos, setGrupo] = useState([]);
    const [gruposDeleted, setGrupoDeleted] = useState([]);

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const [isLoading, setIsLoading] = useState(true);

    const [gruposHorarios, setGruposHorarios] = useState ([]);
    const [gruposHorarioSelected, setGruposHorarioSelected] = useState (null);

    const [hayCambios, setCambios] = useState (false);

    const loadCursosLevantables = async (inputValue) => {
        try {
            const response_posibles = await axios.get(`${API_URL}/curso/posibles_levantar`, {
                params: { codigo_curso_matricular: curso.codigo},
                withCredentials: true,
            });

            const response_all = await axios.get(`${API_URL}/curso/get_all`, {
                params: { codigo_curso_matricular: curso.codigo},
                withCredentials: true,
            });

            const cursos_posibles = response_posibles.data;
            // Filtro por nombre o código
            const filtered_posibles = cursos_posibles.filter(curso =>
                curso.nombre.toLowerCase().includes(inputValue.toLowerCase()) ||
                curso.codigo.toLowerCase().includes(inputValue.toLowerCase())
            );

            // Mapeo al formato necesario para el Select
            const opciones_posibles = filtered_posibles.map(curso => ({
                value: curso.codigo,
                label: `${curso.nombre} - ${curso.codigo}`
            }));

            const all_cursos = response_all.data;
            // Filtro por nombre o código
            const filtered_all = all_cursos.filter(curso =>
                curso.nombre.toLowerCase().includes(inputValue.toLowerCase()) ||
                curso.codigo.toLowerCase().includes(inputValue.toLowerCase())
            );

            // Mapeo al formato necesario para el Select
            const all_opciones = filtered_all.map(curso => ({
                value: curso.codigo,
                label: `${curso.nombre} - ${curso.codigo}`
            }));

            setCursosLevantamiento(opciones_posibles);

            return all_opciones
        } catch (error) {
            console.error('Error cargando cursos:', error);
            return [];
        }
    };

    const loadCursosIndispensables = async (inputValue) => {
        try {
            const response_indispensables = await axios.get(`${API_URL}/curso/indispensables`, {
                params: { codigo_curso_matricular: curso.codigo},
                withCredentials: true,
            });

            const response_all = await axios.get(`${API_URL}/curso/get_all`, {
                params: { codigo_curso_matricular: curso.codigo},
                withCredentials: true,
            });

            const cursos_indispensables = response_indispensables.data;
            // Filtro por nombre o código
            const filtered_indispensables = cursos_indispensables.filter(curso =>
                curso.nombre.toLowerCase().includes(inputValue.toLowerCase()) ||
                curso.codigo.toLowerCase().includes(inputValue.toLowerCase())
            );

            // Mapeo al formato necesario para el Select
            const opciones_indispensables = filtered_indispensables.map(curso => ({
                value: curso.codigo,
                label: `${curso.nombre} - ${curso.codigo}`
            }));

            const all_cursos = response_all.data;
            // Filtro por nombre o código
            const filtered_all = all_cursos.filter(curso =>
                curso.nombre.toLowerCase().includes(inputValue.toLowerCase()) ||
                curso.codigo.toLowerCase().includes(inputValue.toLowerCase())
            );

            // Mapeo al formato necesario para el Select
            const all_opciones = filtered_all.map(curso => ({
                value: curso.codigo,
                label: `${curso.nombre} - ${curso.codigo}`
            }));

            setCursosIndispensables(opciones_indispensables);

            return all_opciones
        } catch (error) {
            console.error('Error cargando cursos:', error);
            return [];
        }
    };

    const handleCursosIndispensablesChange = (selected) => {
    // Detectar cuál fue removido
    const removido = cursosIndispensables.find(curso =>
        !selected?.some(sel => sel.value === curso.value)
    );

    if (removido && removido.value !== undefined) {
        setCursosInactivar(prev => {
            if (!prev.includes(removido.value)) {
                return [...prev, removido];
            }
            return prev;
        });
    }

    setCursosIndispensables(selected || []);
    };

    const handleCursosLevantablesChange = (selected) => {
    // Detectar cuál fue removido
    const removido = cursosLevantamiento.find(curso =>
        !selected?.some(sel => sel.value === curso.value)
    );

    if (removido && removido.value !== undefined) {
        setCursosInactivar(prev => {
            if (!prev.includes(removido.value)) {
                return [...prev, removido];
            }
            return prev;
        });
    }

    setCursosLevantamiento(selected || []);

    };

    const [data, setData] = useState([]);
    const loadGrupos = async () => {
        try {
            setIsLoading (true);
            const response = await axios.get(`${API_URL}/grupos/filter_by_codigo_curso`, {
                params: { codigo_curso: codigo },
                withCredentials: true,
            });

            const grupos = response.data;
            setGruposHorarios(grupos);

            const gruposFormateados = grupos.map(grupo => ({
                grupo: grupo.numero,
                cupos: grupo.cupos
            }));

            setData(gruposFormateados);

        } catch (error) {
            console.error('Error cargando grupos:', error);
            return [];
        } finally {
            if (cursosIndispensables && cursosLevantamiento)
                setIsLoading (false);
        }
    };

    useEffect(() => {
        if (curso) {
            setNombre(curso.nombre || '');
            setCodigo(curso.codigo || '');
            setEstado(curso.estado || '');
        } else {
            setModalTipo(1);
            setModalMensaje('Error cargando la información del curso.');
        }
    }, [curso]);

    useEffect(() => {
        if (codigo) {
            loadGrupos();
        }
    }, [codigo]);

    const [isSaved, setIsSaved] = useState(false);

    const handleDoubleClick = (row) => {
        const grupoEncontrado = gruposHorarios.find(
            g => Number(g.numero) === Number(row.grupo)
        );

        if (grupoEncontrado) {
            setGruposHorarioSelected({ ...grupoEncontrado });
        } else {
            console.log("Grupo no encontrado");
        }

    };

    useEffect(() => {
        if (gruposHorarioSelected !== null) {
            setModalTipo(3);
            setModalMensaje('Datos del grupo');
        }
    }, [gruposHorarioSelected]);

    const validarDataGrupos = async (data) => {
        const { grupo, cupos, dia1, horaEntrada1, horaSalida1, dia2, horaEntrada2, horaSalida2 } = data;
        if (!grupo || !cupos || !dia1 || !horaEntrada1 || !horaSalida1) {
            setModalTipo(1);
            setModalMensaje('Por favor, complete los campos de número de grupo, cantidad de cupos y horario.');
            return false;
        }

        if (dia2 && (!horaEntrada2 || !horaSalida2)) {
            setModalTipo(1);
            setModalMensaje('Ingrese el horario correspondiente para el día 2.');
            return false;
        }

        if (horaEntrada1 > horaSalida1 || dia2 && (horaEntrada2 > horaSalida2)){
            setModalTipo(1);
            setModalMensaje('La hora de entrada no puede ser posterior a la hora de salida.');
            return false;
        }

        return true;
    }

    const handleEditGroup = async (data) => {
        const validacion = await validarDataGrupos(data);
        if (validacion === false) return;

        const { grupo, cupos, dia1, horaEntrada1, horaSalida1, dia2, horaEntrada2, horaSalida2 } = data;

        try {
            const horarios = [
                { dia: dia1, horaEntrada: horaEntrada1, horaSalida: horaSalida1 }
            ];
            if (dia2 && horaEntrada2 && horaSalida2) {
                horarios.push({ dia: dia2, horaEntrada: horaEntrada2, horaSalida: horaSalida2 });
            }

            const nuevo_grupo = {
                "codigo_curso": codigo,
                "numero": grupo,
                "cupos":cupos,
                "horarios": horarios,
            }

            await axios.put(`${API_URL}/grupos/update_grupo`, nuevo_grupo, {
                withCredentials: true,
            });

            await loadGrupos ();
            setModalTipo(1);
            setModalMensaje('Grupo editado exitosamente.');
        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al editar grupo.');
        }
    }

    const save = async () => {
        // Validar que nombre y código no estén vacíos (ni solo espacios)
        if (nombre.trim() === '' || codigo.trim() === '') {
            setModalTipo(1);
            setModalMensaje('Por favor, complete los campos de nombre y código.');
            return;
        }
        try {
            setIsLoading (true);
            const payload = {
                nombre: nombre.trim(),
                estado: (estado === 'Habilitado') ? true : false,
                cursos_indispensables: cursosIndispensables.map(c => c.value), // Send only codes
                cursos_levantables: cursosLevantamiento.map(c => c.value),   // Send only codes
                cursos_inactivar: cursosInactivar.map(c =>c.value),
                grupos: grupos
            }
            

            await axios.put(`${API_URL}/curso/editar/${curso.codigo}`, payload, { // Use original curso.codigo for the URL
                withCredentials: true,
            });

            
            if (gruposDeleted?.length) {
                await axios.delete(`${API_URL}/grupos/${curso.codigo}`, {
                    data: { grupos: gruposDeleted },
                    withCredentials: true
                });
            }

            setModalTipo(1);
            setModalMensaje('Curso guardado exitosamente.');
            setIsSaved(true); // This will trigger navigation in onClose of ModalMessage

        } catch (err) {
            console.error("Error al guardar el curso:", err.response?.data?.message || err.message);
            setModalTipo(1);
            setModalMensaje(err.response?.data?.message || 'Ocurrió un error al guardar el curso, por favor intente de nuevo.');
        } finally {
            setIsLoading (false);
        }
    };

    const saveClick = async () => {
        setModalTipo(2);
        setModalMensaje('¿Está seguro de que desea continuar con la edición del curso?');
    };

    const headers = [
        { name: 'Grupo', key: 'grupo' },
        { name: 'Cantidad de cupos', key: 'cupos' }
    ];

    const [selectedRows, setSelectedRows] = useState([]);

    const handleRowClick = (index) => {
        const newSelected = selectedRows.includes(index)
            ? selectedRows.filter(i => i !== index)
            : [...selectedRows, index];
        setSelectedRows(newSelected);
    };

    const renderRow = (row, index, rowProps = {}) => (
        <tr {...rowProps}
            onDoubleClick={() => handleDoubleClick(row)} >
            <td>{row.grupo}</td>
            <td>{row.cupos}</td>
        </tr>
    );

    const handleDeleteGroup = async() => {
        try {
            // Obtener los grupos completos a eliminar desde gruposHorarios, usando el grupo.numero de `data`
            const selectedDelete = selectedRows.map(index => {
                const grupoNumero = data[index].grupo;
                return gruposHorarios.find(g => String(g.numero) === String(grupoNumero)) || {};
            }).filter(g => g.numero && g.codigo_curso); // filtrar objetos incompletos

            // Agregar a grupoDeleted, evitando duplicados
            setGrupoDeleted(prev => {
                const nuevos = selectedDelete.filter(sel =>
                    !prev.some(
                        g =>
                            String(g.numero) === String(sel.numero) &&
                            String(g.codigo_curso) === String(sel.codigo_curso)
                    )
                );
                return [...prev, ...nuevos];
            });

            // Filtrar data eliminando los seleccionados
            const newData = data.filter(item =>
                !selectedDelete.some(
                    sel => String(sel.numero) === String(item.grupo)
                )
            );
            setData(newData);

            // Filtrar gruposHorarios eliminando los seleccionados
            setGruposHorarios(prev =>
                prev.filter(
                    grupo =>
                        !selectedDelete.some(
                            sel =>
                                String(sel.numero) === String(grupo.numero) &&
                                String(sel.codigo_curso) === String(grupo.codigo_curso)
                        )
                )
            );

            // Limpiar selección y actualizar modal
            setSelectedRows([]);
            setModalTipo(1);

            if (selectedDelete.length > 1) {
                setModalMensaje('Los grupos fueron eliminados exitosamente.');
            } else {
                setModalMensaje(`El grupo ${selectedDelete[0].numero} fue eliminado exitosamente.`);
            }
            setCambios (true);
        } catch (err) {
            console.error(err);
            setModalTipo(1);
            setModalMensaje('Error al eliminar los grupos.');
        }
    }

    const handleDeleteGroupClick = async() => {
        if (selectedRows.length === 0) {
            setModalTipo(1);
            setModalMensaje('Por favor seleccione al menos un grupo para eliminar.');
        } else{
            setModalTipo(2);
            setModalMensaje('¿Está seguro de que desea eliminar los grupos seleccionados?');
        }
    };

    const handleAddGroup = () => {
        setModalTipo(3);
        setModalMensaje('Ingrese los datos del grupo a agregar');
    }

    const handleAddGroupData = async (data) => {
        const validacion = await validarDataGrupos(data);
        if (validacion === false) return;

        const { grupo, cupos, dia1, horaEntrada1, horaSalida1, dia2, horaEntrada2, horaSalida2 } = data;

        try {
            const horarios = [
                { dia: dia1, horaEntrada: horaEntrada1, horaSalida: horaSalida1 }
            ];
            if (dia2 && horaEntrada2 && horaSalida2) {
                horarios.push({ dia: dia2, horaEntrada: horaEntrada2, horaSalida: horaSalida2 });
            }

            const nuevo_grupo = {
                    "codigo_curso": codigo,
                    "numero": grupo,
                    "cupos":cupos,
                    "horarios": horarios,
                }

            const yaExiste = gruposHorarios.some(
                grupo =>
                    String(grupo.numero) === String(nuevo_grupo.numero) &&
                    String(grupo.codigo_curso) === String(nuevo_grupo.codigo_curso)
            );

            if (yaExiste) {
                setModalTipo(1);
                setModalMensaje("Ya existe un grupo con ese número.");
            } else {
                setCambios (true);
                setGruposHorarios(prev => [...prev, nuevo_grupo]);
                setGrupo(prev => {
                    const yaExiste = prev.some(
                        g =>
                            String(g.numero) === String(nuevo_grupo.numero) &&
                            String(g.codigo_curso) === String(nuevo_grupo.codigo_curso)
                    );
                    return yaExiste ? prev : [...prev, nuevo_grupo];
                });

                setData(prevData => [
                    ...prevData,
                    {
                        grupo: nuevo_grupo.numero,
                        cupos: nuevo_grupo.cupos
                    }
                ]);

                setGrupoDeleted(prev =>
                    prev.filter(
                        grupo =>
                            String(grupo.numero) !== String(nuevo_grupo.numero) ||
                            String(grupo.codigo_curso) !== String(nuevo_grupo.codigo_curso)
                    )
                );
                setModalTipo(1);
                setModalMensaje('Grupo guardado exitosamente.');
            }

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al agregar grupo.');
        }
    };

    const confirmAction = async () => {
        if (hayCambios){
            setModalTipo(2);
            setModalMensaje('Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?');
        } else {
            navigate('/cursos');
        }
    }

    if (isLoading) {
        return (
            <div className="dashboard-container">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    return (
        <div className="edit-curso-container">
            <div className="edit-curso-header">
                <IoIosArrowBack
                    className="perfil-header-icon-back"
                    onClick={confirmAction}
                    title="Cancelar edición"
                />
                <h1 className='edit-curso-title'>Editar curso</h1>
            </div>
            <div className="edit-curso-data">
                <div className='edit-curso-left'>
                    <div className="edit-curso-field">
                        <label className="edit-curso-label">Nombre</label>
                        <input className="edit-curso-input"
                            type="text"
                            id="nombre curso"
                            name="nombre curso"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}/>
                    </div>
                    <div className="edit-curso-field">
                        <label className="edit-curso-label">Código</label>
                        <input className="edit-curso-input"
                            type="text"
                            id="codigo curso"
                            name="codigo curso"
                            value={codigo}
                            onChange={(e) => setCodigo(e.target.value)}/>
                    </div>
                    <div className="edit-curso-field">
                        <label className="edit-curso-label">Estado</label>
                        <input className="edit-curso-input"
                            type="text"
                            id="estado curso"
                            name="estado curso"
                            value={estado}
                            disabled/>
                        <input className='edit-curso-checkbox'
                            type="checkbox"
                            checked={estado === 'Habilitado'}
                            onChange={(e) => setEstado(e.target.checked ? 'Habilitado' : 'Deshabilitado')}
                        />
                    </div>
                    <div className='edit-curso-option'>
                        <h3 className='edit-curso-h3'>Curso indispensable</h3>
                        <AsyncSelect className='edit-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            loadOptions ={loadCursosIndispensables}
                            defaultOptions
                            closeMenuOnSelect={false}
                            value={cursosIndispensables}
                            onChange={handleCursosIndispensablesChange}
                        />
                    </div>
                    <div className='edit-curso-option'>
                        <h3 className='edit-curso-h3'>Posibilidad de levantamiento</h3>
                        <AsyncSelect className='edit-curso-select'
                            placeholder="Buscar curso"
                            isMulti
                            loadOptions ={loadCursosLevantables}
                            defaultOptions
                            closeMenuOnSelect={false}
                            value={cursosLevantamiento}
                            onChange={handleCursosLevantablesChange}
                        />
                    </div>
                </div>

                <div className="edit-curso-right">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th colSpan={headers.length} className="edittable-header-section">
                                    <div className="edit-header-section-content">
                                        <span className="edit-section-title">Grupos</span>
                                        <div className="edit-action-icons">
                                            <PiTrashSimpleBold className="edit-icon" onClick={handleDeleteGroupClick} />
                                            <HiPlus className="edit-icon" onClick={handleAddGroup} />
                                        </div>
                                    </div>
                                </th>
                            </tr>
                            <tr>
                                {headers.map((headerItem, index) => (
                                    <th key={index}>
                                        {typeof headerItem === 'object' ? headerItem.name : headerItem}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, index) => {
                                const isSelected = selectedRows.includes(index);
                                const rowProps = {
                                    key: index,
                                    onClick: () => handleRowClick(index),
                                    className: isSelected ? 'selected-row' : ''
                                };
                                return renderRow(row, index, rowProps);
                            })}
                        </tbody>
                    </table>

                    <button className="edit-curso-save-btn" onClick={saveClick}>
                        Guardar cambios
                    </button>
                </div>
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    if (modalMensaje === "Por favor, complete los campos de número de grupo, cantidad de cupos y horario." 
                        || modalMensaje === 'Ingrese el horario correspondiente para el día 2.'
                        || modalMensaje === 'La hora de entrada no puede ser posterior a la hora de salida.'
                        || modalMensaje === "Ya existe un grupo con ese número."){
                        handleAddGroup();
                    } else if (modalMensaje === 'Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?'){
                        navigate('/cursos');
                    } else {
                        setModalMensaje('');
                        if (isSaved) {
                            setIsSaved(false);
                            navigate('/cursos');
                        }
                    }
                }}
                onConfirm={async (newGroup) => {
                    if (modalTipo === 3) {
                        if (modalMensaje === 'Datos del grupo') await handleEditGroup (newGroup);
                        else await handleAddGroupData (newGroup);
                    } else if (modalMensaje === "¿Está seguro de que desea continuar con la edición del curso?"
                            || modalMensaje === 'Tiene cambios sin guardar, ¿desea guardar los cambios antes de salir?'){
                        await save ();
                    } else{
                        await handleDeleteGroup ();
                    }
                }}
                {...(modalMensaje === 'Datos del grupo' ? { data: gruposHorarioSelected } : {})}
            />
        </div>
    );
};

export default EditCurso;