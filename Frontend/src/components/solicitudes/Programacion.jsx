import React, { useState, useEffect, useMemo } from 'react';
import './Programacion.css';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale';
import ModalMessage from '../../pages/ModalMessage';
import Select from 'react-select';

const Programacion = () => {

    const API_URL = import.meta.env.VITE_API_URL;

    const [marcadoReq, setMarcadoReq] = useState(false);
    const [marcadoInc, setMarcadoInc] = useState(false);

    const [marcadoReqInicial, setMarcadoReqInicial] = useState(false);
    const [marcadoIncInicial, setMarcadoIncInicial] = useState(false);

    const [dateFromReq, setDateFromReq] = useState(null);
    const [dateUntilReq, setDateUntilReq] = useState(null);
    const [dateFromInc, setDateFromInc] = useState(null);
    const [dateUntilInc, setDateUntilInc] = useState(null);

    // Add state for initial dates
    const [dateFromReqInicial, setDateFromReqInicial] = useState(null);
    const [dateUntilReqInicial, setDateUntilReqInicial] = useState(null);
    const [dateFromIncInicial, setDateFromIncInicial] = useState(null);
    const [dateUntilIncInicial, setDateUntilIncInicial] = useState(null);

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const [periodoReq, setPerdiodoReq] = useState([]);
    const [periodoInc, setPerdiodoInc] = useState([]);
    

    const options = [
        { label: 'Semestre I', value: 'Semestre I' },
        { label: 'Semestre II', value: 'Semestre II' },
        { label: 'Verano', value: 'Verano' }
    ];
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading (true);
        axios.get(`${API_URL}/recepcion/get_periodos_recepcion_activos`, {
            withCredentials: true
        })
        .then((res) => {
            const { periodo_levantamiento, periodo_inclusion } = res.data;
            const ahora = new Date();

            if (periodo_levantamiento && new Date(periodo_levantamiento.fecha_final) >= ahora) {
                const periodoEncontrado = options.find(opt => opt.value === periodo_levantamiento.periodo);
                setMarcadoReq(true);
                setMarcadoReqInicial(true);
                setPerdiodoReq(periodoEncontrado);
            }

            if (periodo_inclusion && new Date(periodo_inclusion.fecha_final) >= ahora) {
                const periodoEncontrado = options.find(opt => opt.value === periodo_inclusion.periodo);
                setMarcadoInc(true);
                setMarcadoIncInicial(true);
                setPerdiodoInc(periodoEncontrado);
            }
            setIsLoading (false);
        })
        .catch((err) => {
            console.error('Error al obtener periodos activos:', err);
        });
    }, []);

    useEffect(() => {
        if (periodoReq && periodoReq.value) {
            setIsLoading (true);
            axios.get(`${API_URL}/recepcion/levantamiento/periodo_recepcion`, {
                params: { periodo: periodoReq?.value },
                withCredentials: true,
            })
            .then((res) => {
                const isActive = res.data.estado; // Assuming 'estado' is correct from your backend for this
                const initialDateFrom = res.data.fecha_inicial ? new Date(res.data.fecha_inicial) : null;
                const initialDateUntil = res.data.fecha_final ? new Date(res.data.fecha_final) : null;

                setMarcadoReq(isActive);
                setMarcadoReqInicial(isActive);
                setDateFromReq(initialDateFrom);
                setDateFromReqInicial(initialDateFrom);
                setDateUntilReq(initialDateUntil);
                setDateUntilReqInicial(initialDateUntil);
                setIsLoading (false);
            })
            .catch((err) => {
                setMarcadoReq(false);
                setMarcadoReqInicial(false);
                setDateFromReq(null);
                setDateFromReqInicial(null);
                setDateUntilReq(null);
                setDateUntilReqInicial(null);
                console.error('Error al obtener datos de levantamiento:', err);
                setIsLoading (false);
            });
        } else {
            // Reset if period is deselected
            setMarcadoReq(false);
            setMarcadoReqInicial(false);
            setDateFromReq(null);
            setDateFromReqInicial(null);
            setDateUntilReq(null);
            setDateUntilReqInicial(null);
            setIsLoading (false);
        }
    }, [periodoReq, API_URL]);

    useEffect(() => {
        if (periodoInc && periodoInc.value) {
            setIsLoading (true);
            axios.get(`${API_URL}/recepcion/inclusion/periodo_recepcion`, {
                params: { periodo: periodoInc?.value },
                withCredentials: true,
            })
            .then((res) => {
                const isActive = res.data.estado; // Assuming 'estado' is correct
                const initialDateFrom = res.data.fecha_inicial ? new Date(res.data.fecha_inicial) : null;
                const initialDateUntil = res.data.fecha_final ? new Date(res.data.fecha_final) : null;

                setMarcadoInc(isActive);
                setMarcadoIncInicial(isActive);
                setDateFromInc(initialDateFrom);
                setDateFromIncInicial(initialDateFrom);
                setDateUntilInc(initialDateUntil);
                setDateUntilIncInicial(initialDateUntil);
                setIsLoading (false);
            })
            .catch((err) => {
                setMarcadoInc(false);
                setMarcadoIncInicial(false);
                setDateFromInc(null);
                setDateFromIncInicial(null);
                setDateUntilInc(null);
                setDateUntilIncInicial(null);
                console.error('Error al obtener datos de inclusión:', err);
                setIsLoading (false);
            });
        } else {
            // Reset if period is deselected
            setMarcadoInc(false);
            setMarcadoIncInicial(false);
            setDateFromInc(null);
            setDateFromIncInicial(null);
            setDateUntilInc(null);
            setDateUntilIncInicial(null);
            setIsLoading (false);
        }
    }, [periodoInc, API_URL]);

    const convertirFechaACR = (date) => {
        // Opciones para obtener la fecha en zona horaria Costa Rica
        return date.toLocaleString('sv-SE', { timeZone: 'America/Costa_Rica' }).replace(' ', 'T');
    };

    // Helper to compare dates (handles nulls)
    const areDatesEqual = (date1, date2) => {
        if (date1 === null && date2 === null) return true;
        if (date1 === null || date2 === null) return false;
        return date1.getTime() === date2.getTime();
    };

    const hasReqChanged = useMemo(() => {
        if (!periodoReq || !periodoReq.value) return false;
        const checkboxChanged = marcadoReq !== marcadoReqInicial;
        const dateFromChanged = !areDatesEqual(dateFromReq, dateFromReqInicial);
        const dateUntilChanged = !areDatesEqual(dateUntilReq, dateUntilReqInicial);
        return checkboxChanged || dateFromChanged || dateUntilChanged;
    }, [marcadoReq, marcadoReqInicial, dateFromReq, dateFromReqInicial, dateUntilReq, dateUntilReqInicial, periodoReq]);

    const hasIncChanged = useMemo(() => {
        if (!periodoInc || !periodoInc.value) return false;
        const checkboxChanged = marcadoInc !== marcadoIncInicial;
        const dateFromChanged = !areDatesEqual(dateFromInc, dateFromIncInicial);
        const dateUntilChanged = !areDatesEqual(dateUntilInc, dateUntilIncInicial);
        return checkboxChanged || dateFromChanged || dateUntilChanged;
    }, [marcadoInc, marcadoIncInicial, dateFromInc, dateFromIncInicial, dateUntilInc, dateUntilIncInicial, periodoInc]);

    const save = async () => {
        try {
            let anyChangeSaved = false;

            // --- Levantamiento Section ---
            if (periodoReq && periodoReq.value) {
                const periodoReqModificado = marcadoReq !== marcadoReqInicial;
                // Check if dates are present and different from initial
                const fechasReqCambiadas = (!areDatesEqual(dateFromReq, dateFromReqInicial) || !areDatesEqual(dateUntilReq, dateUntilReqInicial));
                const fechasReqValidasParaGuardar = dateFromReq && dateUntilReq;

                if (periodoReqModificado) {
                    setIsLoading (true);
                    await axios.put(`${API_URL}/recepcion/levantamiento/cambiar_estado`, 
                        { periodo: periodoReq.value },
                        { withCredentials: true }
                    );
                    setMarcadoReqInicial(marcadoReq); // Update initial state
                    anyChangeSaved = true;
                    console.log("Estado de levantamiento cambiado con éxito.");
                    setIsLoading (false);
                }
                
                // Save dates if they changed AND are valid (not null)
                // This 'else if' means dates are only saved if checkbox wasn't modified in this save operation.
                // If you want both to save if both changed, these should be two separate 'if' blocks.
                // For now, sticking to the existing if/else if structure but fixing the state updates.
                else if (fechasReqCambiadas && fechasReqValidasParaGuardar) {
                    setIsLoading (true);
                    await axios.post(`${API_URL}/recepcion/levantamiento/asignar_fechas`, 
                        {
                            periodo: periodoReq.value,
                            fecha_inicial: convertirFechaACR(dateFromReq),
                            fecha_final: convertirFechaACR(dateUntilReq)
                        },
                        { withCredentials: true }
                    );
                    // Update initial states to reflect the save
                    setDateFromReqInicial(dateFromReq);
                    setDateUntilReqInicial(dateUntilReq);
                    anyChangeSaved = true;
                    console.log("Fechas de levantamiento asignadas con éxito.");
                    setIsLoading (false);
                }
            }

            // --- Inclusiones Section ---
            if (periodoInc && periodoInc.value) {
                const periodoIncModificado = marcadoInc !== marcadoIncInicial;
                const fechasIncCambiadas = (!areDatesEqual(dateFromInc, dateFromIncInicial) || !areDatesEqual(dateUntilInc, dateUntilIncInicial));
                const fechasIncValidasParaGuardar = dateFromInc && dateUntilInc;

                if (periodoIncModificado) {
                    setIsLoading (true);
                    await axios.put(`${API_URL}/recepcion/inclusion/cambiar_estado`, 
                        { periodo: periodoInc.value },
                        { withCredentials: true }
                    );
                    setMarcadoIncInicial(marcadoInc); // Update initial state
                    anyChangeSaved = true;
                    console.log("Estado de inclusión cambiado con éxito.");
                    setIsLoading (false);
                }
                
                else if (fechasIncCambiadas && fechasIncValidasParaGuardar) {
                    setIsLoading (true);
                    await axios.post(`${API_URL}/recepcion/inclusion/asignar_fechas`, 
                        {
                            periodo: periodoInc.value,
                            fecha_inicial: convertirFechaACR(dateFromInc),
                            fecha_final: convertirFechaACR(dateUntilInc)
                        },
                        { withCredentials: true }
                    );
                    // Update initial states to reflect the save
                    setDateFromIncInicial(dateFromInc);
                    setDateUntilIncInicial(dateUntilInc);
                    anyChangeSaved = true;
                    console.log("Fechas de inclusión asignadas con éxito.");
                    setIsLoading (false);
                }
            }
          
            if (anyChangeSaved) {
                setModalTipo(1);
                setModalMensaje('Cambios guardados exitosamente.');
            } else if (hasReqChanged || hasIncChanged) {
                // This might be hit if changes were made but not saveable (e.g., dates became null)
                setModalTipo(1); // Or a different type/message
                setModalMensaje('No se realizaron cambios que requirieran guardado o algunos cambios no eran válidos para guardar.');
            }

        } catch (err) {
            console.error("Error al guardar los cambios:", err.response || err.message || err);
            setModalTipo(1); // Or a specific error type
            setModalMensaje(`Error al guardar los cambios: ${err.response?.data?.msg || err.message}`);
        }
    };

    if (isLoading) {
        return (
            <div className="dashboard-container">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    return (
        <div className="progra-container">
            <h1 className='progra-title'>Programación de Solicitudes</h1>
            <div className="progra-data">
                <div className='progra-box'>
                    <h3>Levantamiento de Requisitos</h3>
                    <div className='progra-check'>
                        <span>Recepción de solicitudes</span>
                        <input
                            type="checkbox"
                            className="progra-checkbox"
                            checked={marcadoReq}
                            onChange={(e) => setMarcadoReq(e.target.checked)}
                        />
                    </div>
                    <div className='progra-periodo'>
                        <p>Periodo</p>
                        <Select className='progra-select'
                            placeholder="Seleccionar periodo"
                            options={options}
                            closeMenuOnSelect={false}
                            value={periodoReq}
                            onChange={(selected)=>setPerdiodoReq(selected)}
                        />
                    </div>
                    <div className="progra-fechas">
                        <p>Programar recepción:</p>
                        <div className='progra-fecha'>
                            <span>Desde</span>
                            <DatePicker
                                selected={dateFromReq}
                                onChange={(date) => setDateFromReq(date)}
                                dateFormat="dd/MM/yyyy HH:mm"
                                showTimeSelect
                                timeIntervals={30}
                                timeCaption="Hora"
                                timeFormat="HH:mm"
                                locale={es}
                                placeholderText="Seleccione fecha y hora"
                            />
                        </div>
                        <div className='progra-fecha'>
                            <span>Hasta</span>
                            <DatePicker
                                selected={dateUntilReq}
                                onChange={(date) => setDateUntilReq(date)}
                                dateFormat="dd/MM/yyyy HH:mm"
                                showTimeSelect
                                timeIntervals={30}
                                timeCaption="Hora"
                                timeFormat="HH:mm"
                                locale={es}
                                placeholderText="Seleccione fecha y hora"
                            />
                        </div>
                        <button 
                            className="progra-save-btn" 
                            onClick={save}
                            disabled={!hasReqChanged}
                        >
                            Guardar cambios
                        </button>
                    </div>
                </div>
                <div className='progra-box'>
                    <h3>Inclusiones</h3>
                    <div className='progra-check'>
                        <span>Recepción de solicitudes</span>
                        <input
                            type="checkbox"
                            className="progra-checkbox"
                            checked={marcadoInc}
                            onChange={(e) => setMarcadoInc(e.target.checked)}
                        />
                    </div>
                    <div className='progra-periodo'>
                        <p>Periodo</p>
                        <Select className='progra-select'
                            placeholder="Seleccionar periodo"
                            options={options}
                            closeMenuOnSelect={false}
                            value={periodoInc}
                            onChange={(selected)=>setPerdiodoInc(selected)}
                        />
                    </div>
                    <div className="progra-fechas">
                        <p>Programar recepción:</p>
                        <div className='progra-fecha'>
                            <span>Desde</span>
                            <DatePicker
                                selected={dateFromInc}
                                onChange={(date) => setDateFromInc(date)}
                                dateFormat="dd/MM/yyyy HH:mm"
                                showTimeSelect
                                timeIntervals={30}
                                timeCaption="Hora"
                                timeFormat="HH:mm"
                                locale={es}
                                placeholderText="Seleccione fecha y hora"
                            />
                        </div>
                        <div className='progra-fecha'>
                            <span>Hasta</span>
                            <DatePicker
                                selected={dateUntilInc}
                                onChange={(date) => setDateUntilInc(date)}
                                dateFormat="dd/MM/yyyy HH:mm"
                                showTimeSelect
                                timeIntervals={30}
                                timeCaption="Hora"
                                timeFormat="HH:mm"
                                locale={es}
                                placeholderText="Seleccione fecha y hora"
                            />
                        </div>
                    </div>
                    <button 
                        className="progra-save-btn" 
                        onClick={save}
                        disabled={!hasIncChanged}
                    >
                        Guardar cambios
                    </button>
                </div>
            </div>
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => setModalMensaje('')}
            />
        </div>
    );
};

export default Programacion;