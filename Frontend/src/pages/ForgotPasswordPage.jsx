import React, { useState } from 'react';
// import { doSendPasswordResetEmail } from '../firebase/auth'; // Adjust the import path as necessary
import { useMediaQuery } from 'react-responsive';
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
            <div className="forgot-password-card">
                <h2 className={`forgot-password-title ${isTabletOrMobile ? 'mobile' : ''}`}>
                    ¿Olvidaste tu contraseña?
                </h2>
                <form onSubmit={handleSubmit} className="forgot-password-form">
                    <div>
                        <label
                            htmlFor="email"
                            className={`forgot-password-label ${isTabletOrMobile ? 'mobile' : ''}`}
                        >
                            Ingrese su dirección de correo electrónico para recibir un enlace de restablecimiento de contraseña.
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={`forgot-password-input ${isTabletOrMobile ? 'mobile' : ''}`}
                        />
                    </div>
                    <button
                        type="submit"
                        className={`forgot-password-button ${isTabletOrMobile ? 'mobile' : ''}`}
                    >
                        Enviar enlace
                    </button>
                </form>
                {message && (
                    <p className={`forgot-password-message ${isTabletOrMobile ? 'mobile' : ''}`}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordPage;