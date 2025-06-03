import React, { useState, useEffect } from 'react';
import logo from '../assets/logoTEC.svg';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import './ResetPasswordPage.css';

const ResetPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [lastPassword, setLastPassword] = useState('');
    const [showLastPassword, setShowLastPassword] = useState(false);

    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [confirmPassword, setConfirmPassword] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [message, setMessage] = useState('');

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
            <div className='reset-header'>
                <Link to={'/forgotPassword'} className="reset-header-icon-link">
                    <IoIosArrowBack className="reset-header-icon" />
                </Link>
                <h1 className="reset-header-title">Cambio de contraseña</h1>
            </div>
            <form onSubmit={handleSubmit} className="forgot-password-form">
                <div>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className={`reset-password-input`}
                        placeholder="Correo @estudiantec.cr / @itcr.ac.cr"
                    />
                </div>
                <div className='input-with-icon'>
                    <input
                        type={showLastPassword ? "text" : "password"}
                        id="lastPassword"
                        value={lastPassword}
                        onChange={(e) => setLastPassword(e.target.value)}
                        required
                        className={`reset-password-input`}
                        placeholder="Contraseña temporal"
                    />
                    <button
                        type="button"
                        className="eye-toggle-reset"
                        onClick={() => setShowLastPassword(!showLastPassword)}
                        aria-label="Mostrar u ocultar contraseña"
                    >
                        {showLastPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                <div className='input-with-icon'>
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className={`reset-password-input`}
                        placeholder="Nueva contraseña"
                    />
                    <button
                        type="button"
                        className="eye-toggle-reset"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Mostrar u ocultar contraseña"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                <div className='input-with-icon'>
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className={`reset-password-input`}
                        placeholder="Confirmar contraseña"
                    />
                    <button
                        type="button"
                        className="eye-toggle-reset"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label="Mostrar u ocultar contraseña"
                    >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                <button
                    type="submit"
                    className={`forgot-password-button`}
                >
                    Cambiar contraseña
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

export default ResetPasswordPage;