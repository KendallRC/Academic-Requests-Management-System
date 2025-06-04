import React, { useState } from 'react';
import logo from '../assets/logoTEC.svg';
import { useMediaQuery } from 'react-responsive';
import { Link, useNavigate } from 'react-router-dom';
import './ForgotPasswordPage.css';
import ModalMessage from  '../pages/ModalMessage';

const ForgotPasswordPage = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const doSendPasswordResetEmail = async (email) => {
        try {
            const response = await fetch(`${API_URL}/login/generar_contraseña_temporal`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({ email})
            });

            const data = await response.json();

            if (!response.ok) {
                const message = data?.Mensaje || 'Error intentando enviar correo con contraseña temporal';
                setMessage(`${message}, por favor intente de nuevo.`);
                throw new Error(message);
            }

            setModalTipo(1);
            setModalMensaje (`Se ha enviado una contraseña temporal a la dirección ${email}.\nPor favor, revise su bandeja de entrada (si no lo encuentra verifique la carpeta de spam o correo no deseado).`);
        } catch (error) {
            setMessage(error.message + ', por favor intente de nuevo.');
            throw error;
        }

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            doSendPasswordResetEmail(email);
            setMessage('Enviando correo...');
        }
    };

    return (
        <div className="forgot-password-container">
            <nav className='forgot-password-header'>
                <div className="nav-logo">
                    <img src={logo} alt="Logo del Tecnológico de Costa Rica" className="nav-logo" />
                </div>
                <p className="login">
                    <Link to={'/login'} className="login-link">
                        Iniciar Sesión
                    </Link>
                </p>
            </nav>
            <div className="forgot-password-card">
                <h1 className="forgot-password-title">Ayuda de autenticación</h1>
                <h2 className="forgot-password-subtitle">¿Primera vez en el sistema?</h2>
                <p className='forgot-password-p'>Si es la primera vez que ingresa al sistema de solicitudes de levantamiento de Requisitos e Inclusiones de la Escuela de Producción Industrial del Tecnológico de Costa Rica, deberá generar una contraseña temporal.
                Para ello, ingrese su correo estudiantil y haga clic en el botón <strong>"Generar contraseña".</strong> Recibirá un correo con su contraseña temporal para acceder al sistema.</p>

                <h2 className="forgot-password-subtitle">¿Olvidó su contraseña?</h2>
                <p className='forgot-password-p'>Si olvidó su contraseña, puede restablecerla ingresando su correo estudiantil y haciendo clic en el botón <strong>“Generar contraseña”. </strong>
                El sistema le enviará un correo con una nueva contraseña temporal que le permitirá ingresar nuevamente.</p>

                <h2 className="forgot-password-subtitle">¿Desea cambiar su contraseña?</h2>
                <p className='forgot-password-p'>Si ya generó una contraseña temporal y desea establecer una nueva contraseña permanente, puede hacerlo dando click <Link to={'/resetPassword'} className="reset-link">aquí.</Link></p>
                <form onSubmit={handleSubmit} className="forgot-password-form">
                    <div>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={`forgot-password-input`}
                            placeholder="Correo @estudiantec.cr / @itcr.ac.cr"
                        />
                    </div>
                    <button
                        type="submit"
                        className={`forgot-password-button`}
                    >
                        Generar contraseña
                    </button>
                </form>
                {message && (
                    <p className={`forgot-password-message`}>
                        {message}
                    </p>
                )}

                <ModalMessage
                    tipo={modalTipo}
                    mensaje={modalMensaje}
                    style={{ whiteSpace: 'pre-line' }}
                    onClose={() => {
                        setModalMensaje('');
                        navigate('/login');
                    }}
                />
            </div>
        </div>
    );
};

export default ForgotPasswordPage;