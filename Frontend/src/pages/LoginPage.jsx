import { React, useState, useContext } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import image from '../assets/aerea_tec.jpg';
import logo from '../assets/logoTEC.svg';
import { Link, useNavigate } from 'react-router-dom';
import './LoginPage.css';
import { AuthContext } from '../contexts/authcontext/Index';

const LoginPage = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate(); // Mueve useNavigate aquí

    const { updateRole } = useContext(AuthContext);

    const doSignInWithEmailAndPassword = async (email, password) => {

        try {
            
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({ email, password })
            });

            console.log("Se realiza el request");

            if (!response.ok) {
                console.log("ENTRA A INCORRECTO");
                const errorData = await response.json();
                setErrorMessage('El correo y contraseña ingresados no coinciden con algún usuario registrado.');
                throw new Error(errorData.error || 'Error de autenticación');
            }

            const data = await response.json();

            console.log("LA COOKIE ES ", data);
            return data;
        } catch (error) {
            setErrorMessage('Error intentando conectar con la base de datos, por favor intente de nuevo.');
            throw error;
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault(); // Asegúrate de prevenir el comportamiento por defecto del formulario
        if (isSigningIn) return;  // Evitar dobles envíos
        setIsSigningIn(true);
        setErrorMessage('');

        if (!isSigningIn) {
            setIsSigningIn(true);
            try {
                
                await doSignInWithEmailAndPassword(email, password);
                const newRole = await updateRole(); // usamos el valor retornado

                console.log("EL ROL ES ", newRole);

                if (newRole === 'Estudiante') {
                    navigate('/historialEstudiante', { replace: true });
                } else if (['Asistente', 'Profesora', 'Administrador'].includes(newRole)) {
                    navigate('/inicio', { replace: true });
                } else {
                    setErrorMessage(`Rol no reconocido (${newRole}). Comuníquese con soporte.`);
                }

            } catch (error) {
                if (error.message === 'Invalid credentials') {
                    setErrorMessage('El correo y contraseña no coinciden con algún usuario registrado.');
                } else {
                    console.error('Unexpected error:', error);
                    setErrorMessage('Error inesperado, por favor intente de nuevo');
                }
            } finally {
                setIsSigningIn(false);
            }
        }
    };

    return (
        <div className="login-page">
            <div className="login-left">
                <div className="login-form-container">
                    <h1 className="login-title">Iniciar Sesión</h1>
                    <form onSubmit={onSubmit} className="login-form">
                        <div className="login-input-container">
                            <input
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="login-input"
                                placeholder="Correo @estudiantec.cr / @itcr.ac.cr"
                            />
                        </div>
                        <div className="login-input-container password-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="login-input"
                                placeholder="Contraseña"
                            />
                            <button
                                type="button"
                                className="eye-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Mostrar u ocultar contraseña"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        {errorMessage && <span className="login-error">{errorMessage}</span>}
                        <button type="submit" disabled={isSigningIn} className="login-button">
                            {isSigningIn ? 'Iniciando sesión' : 'Ingresar'}
                        </button>
                    </form>
                    <p className="forgot-password">
                        <Link to={'/forgotpassword'} className="forgot-password-link">
                            ¿Tiene problemas para acceder?
                        </Link>
                    </p>
                </div>
            </div>
            <div className="login-right">
                <img src={image} alt="TEC Campus" className="login-background-image" />
                <img src={logo} alt="Logo del Tecnológico de Costa Rica" className="login-footer" />
            </div>
        </div>
    );
};

export default LoginPage;