import { React, useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import image from '../assets/aerea_tec.jpg';
import logo from '../assets/logoTEC.png';
import { useMediaQuery } from 'react-responsive';
import { useAuth } from '../contexts/authcontext/Index';
import { Link, useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const isTabletOrMobile = useMediaQuery({ query: '(max-width: 768px)' });
    const [showPassword, setShowPassword] = useState(false);


    const doSignInWithEmailAndPassword = async (email, password) => {   } // TODO

    const onSubmit = async (e) => {
        
        return <Navigate to="/inicio" replace />;
        // e.preventDefault();
        // if (!isSigningIn) {
        //     setIsSigningIn(true);
        //     try {
        //         // await doSignInWithEmailAndPassword(email, password);// TODO
        //     } catch (error) {
        //         setIsSigningIn(false); // Ensure signing in state is reset
        //         if (error.code === 'auth/invalid-credential') {
        //             setErrorMessage('El correo y contraseña no coinciden con algún usuario registrado');
        //         } else {
        //             console.error('Unexpected error:', error);
        //         }
        //     }
        // }
    };

    return (
        <div className="login-page">
            <div className="login-left">
                <div className="login-form-container">
                    <h1 className="login-title">Iniciar Sesión</h1>
                    <form onSubmit={onSubmit} className="login-form">
                        <div className="login-input-container">
                            {//<label className="login-label">Correo @estudiantec.cr / @itcr.ac.cr</label>
                            }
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
                            {//<label className="login-label">Contraseña</label>
                            }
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