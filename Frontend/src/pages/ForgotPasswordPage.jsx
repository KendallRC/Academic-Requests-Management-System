import React, { useState } from 'react';
import logo from '../assets/logoTEC.svg';
// import { doSendPasswordResetEmail } from '../firebase/auth'; // Adjust the import path as necessary
import { useMediaQuery } from 'react-responsive';
import { Link, useNavigate } from 'react-router-dom';
import './ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const isTabletOrMobile = useMediaQuery({ query: '(max-width: 768px)' });

    const doSendPasswordResetEmail = async (email) => {}// TODO

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            doSendPasswordResetEmail(email);
        }
        setMessage(`Se ha enviado un link para el restablecimiento de contraseña a la dirección ${email}. Por favor, revisa tu bandeja de entrada.`);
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
            </div>
        </div>
    );
};

export default ForgotPasswordPage;