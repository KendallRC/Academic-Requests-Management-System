import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUpload, FaQuestionCircle } from 'react-icons/fa';
import './CrearLevantamientoForm.css';

const CrearLevantamientoForm = () => {
    const navigate = useNavigate();
    const [cursoMatricular, setCursoMatricular] = useState('');
    const [requisitoLevantar, setRequisitoLevantar] = useState('');
    const [historialFile, setHistorialFile] = useState(null);
    const [fileName, setFileName] = useState('');

    // Dummy data for dropdowns - replace with actual data fetching if needed
    const cursosDisponibles = [
        { id: 'cm1', nombre: 'Bases de Datos II' },
        { id: 'cm2', nombre: 'Ingeniería de Software I' },
        { id: 'cm3', nombre: 'Redes de Computadoras' },
    ];

    const requisitosDisponibles = [
        { id: 'rl1', nombre: 'Bases de Datos I' },
        { id: 'rl2', nombre: 'Introducción a la Programación' },
        { id: 'rl3', nombre: 'Algoritmos y Estructuras de Datos' },
    ];


    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file && file.type === "application/pdf") {
            setHistorialFile(file);
            setFileName(file.name);
        } else {
            setHistorialFile(null);
            setFileName('');
            alert("Por favor, cargue un archivo PDF.");
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!cursoMatricular || !requisitoLevantar || !historialFile) {
            alert("Por favor, complete todos los campos y cargue el historial académico.");
            return;
        }
        // Handle form submission logic here
        // e.g., send data to backend, then navigate or show success message
        console.log({
            cursoMatricular,
            requisitoLevantar,
            historialFile: fileName,
        });
        alert("Solicitud creada exitosamente (simulado).");
        navigate('/historialEstudiante'); // Navigate back or to a success page
    };

    return (
        <div className="crear-levantamiento-container">
            <div className="crear-levantamiento-header">
                <button onClick={() => navigate(-1)} className="back-button">
                    <FaArrowLeft />
                </button>
                <h1>Crear solicitud de levantamiento de requisitos</h1>
            </div>

            <form onSubmit={handleSubmit} className="crear-levantamiento-form">
                <div className="form-group">
                    <label htmlFor="cursoMatricular">Seleccione el curso a matricular</label>
                    <select
                        id="cursoMatricular"
                        value={cursoMatricular}
                        onChange={(e) => setCursoMatricular(e.target.value)}
                        required
                    >
                        <option value="" disabled>Curso a matricular</option>
                        {cursosDisponibles.map(curso => (
                            <option key={curso.id} value={curso.nombre}>{curso.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="requisitoLevantar">Seleccione el requisito a levantar</label>
                    <select
                        id="requisitoLevantar"
                        value={requisitoLevantar}
                        onChange={(e) => setRequisitoLevantar(e.target.value)}
                        required
                    >
                        <option value="" disabled>Requisito a levantar</option>
                        {requisitosDisponibles.map(req => (
                            <option key={req.id} value={req.nombre}>{req.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group file-upload-group">
                    <div className="file-upload-info">
                        <label>Historial académico</label>
                        <div className="ayuda-text">
                            <FaQuestionCircle className="ayuda-icon" />
                            <span>¿Necesita ayuda? Presione aquí</span>
                        </div>
                    </div>
                    <label htmlFor="historialFile" className="file-upload-area">
                        <FaUpload className="upload-icon" />
                        <span>{fileName || 'Cargar PDF'}</span>
                        <input
                            type="file"
                            id="historialFile"
                            accept=".pdf"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                            required
                        />
                    </label>
                    <p className="file-upload-caption">
                        Descargue y suba el PDF del registro de notas en el historial académico
                    </p>
                </div>

                <button type="submit" className="submit-button">
                    Crear solicitud
                </button>
            </form>
        </div>
    );
};

export default CrearLevantamientoForm;