import React, { useState, useEffect } from 'react';
import logo from '../assets/logoTEC.svg';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import './ResetPasswordPage.css';
import ModalMessage from  '../pages/ModalMessage';

const ResetPasswordPage = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [lastPassword, setLastPassword] = useState('');
    const [showLastPassword, setShowLastPassword] = useState(false);

    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [confirmPassword, setConfirmPassword] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [message, setMessage] = useState('');

    const [modalMensaje, setModalMensaje] = useState('');
    const [modalTipo, setModalTipo] = useState('');

    const doPasswordChange = async (email, old_password, new_password) => {
        try {
            const response = await fetch(`${API_URL}/login/restablecer_contraseña`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    email: email,
                    new_password: new_password,
                    old_password: old_password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                const message = data?.Mensaje || 'Error intentando resetear contraseña temporal';
                setMessage(`${message}, por favor intente de nuevo.`);
                throw new Error(message);
            }

            setModalTipo(1);
            setModalMensaje (`Se ha cambiado la contraseña correctamente para ${email}.`);
        } catch (error) {
            setMessage(error.message + ', por favor intente de nuevo.');
            throw error;
        }

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email && lastPassword && password && confirmPassword) {
            if (password == confirmPassword)
                doPasswordChange(email, lastPassword, password);
            else
                setMessage(`Las contraseñas deben coincidir.`);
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
            <ModalMessage
                tipo={modalTipo}
                mensaje={modalMensaje}
                onClose={() => {
                    setModalMensaje('');
                    navigate('/login');
                }}
            />
        </div>
    </div>
    );
};

export default ResetPasswordPage;