import React, { useState, useEffect } from 'react';
import './Programacion.css';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale';
import ModalMessage from '../../pages/ModalMessage';
import Select from 'react-select';

const Programacion = () => {

    const API_URL = import.meta.env.VITE_API_URL;

    const [marcadoReq, setMarcadoReq] = useState(false); // Para el primero
    const [marcadoInc, setMarcadoInc] = useState(false); // Para el segundo
    const [dateFromReq, setDateFromReq] = useState(null);
    const [dateUntilReq, setDateUntilReq] = useState(null);
    const [dateFromInc, setDateFromInc] = useState(null);
    const [dateUntilInc, setDateUntilInc] = useState(null);

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const [periodoReq, setPerdiodoReq] = useState([]);
    const [periodoInc, setPerdiodoInc] = useState([]);

    const options = [
        { label: 'Semestre I', value: 'Semestre I' },
        { label: 'Semestre II', value: 'Semestre II' },
        { label: 'Verano', value: 'Verano' }
    ];

    useEffect(() => {
        if (periodoReq && periodoReq.value) {

        // Realizar consulta a la base de datos (vía backend)
        axios.get(`${API_URL}/recepcion/levantamiento/estado`, {
                params: { periodo: periodoReq?.value },
                withCredentials: true,
            })
            .then((res) => {
                setMarcadoReq(res.data.estado); // asumimos que la API devuelve "estado"
            })
            .catch((err) => {
            console.error('Error al obtener datos:', err);
            });
        }
    }, [periodoReq]);

    useEffect(() => {
        if (periodoInc && periodoInc.value) {

        // Realizar consulta a la base de datos (vía backend)
        axios.get(`${API_URL}/recepcion/inclusion/estado`, {
                params: { periodo: periodoInc?.value },
                withCredentials: true,
            })
            .then((res) => {
                setMarcadoInc(res.data.estado); // asumimos que la API devuelve "estado"
            })
            .catch((err) => {
            console.error('Error al obtener datos:', err);
            });
        }
    }, [periodoInc]);

    const save = async () => {
        try {
            // Guardar cambios en bd
            // Si se guardan bien:
            setModalTipo(1);
            setModalMensaje('Cambios guardados exitosamente.');

            // Si no:
            //setModalTipo(1);
            //setModalMensaje('Ocurrió un error al guardar los cambios, por favor intente de nuevo.');

        } catch (err) {
            setModalTipo(1);
            setModalMensaje('Error al guardar los cambios.');
        }
    };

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
                </div>
            </div>
            <div className="progra-save-container">
                <button className="progra-save-btn" onClick={save}>
                    Guardar cambios
                </button>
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