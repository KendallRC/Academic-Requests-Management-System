import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { doVerifyPasswordResetCode, doConfirmPasswordReset } from "../firebase/auth";
import { useMediaQuery } from 'react-responsive';
import './ResetPasswordPage.css';

const ResetPasswordPage = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [oobCode, setOobCode] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get("oobCode");
        setOobCode(code);

        doVerifyPasswordResetCode(code)
            .then(response => {
                console.log("Verification response:", response);
            })
            .catch(error => {
                return navigate("/login", { replace: true });
            });
    }, []);

    useEffect(() => {
        if (password && confirmPassword && password !== confirmPassword) {
            setError("Las contraseñas no coinciden.");
        } else {
            setError("");
        }
    }, [password, confirmPassword]);

    const isSubmitDisabled = !password || !confirmPassword || password !== confirmPassword;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await doConfirmPasswordReset(oobCode, password);
            setSuccess(true);
            await new Promise(resolve => setTimeout(resolve, 5000));
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Error during password reset:", error);
            if (error.code === "auth/invalid-action-code") {
                setError("Codigo de acción inválido o vencido. Por favor, verifica el enlace que recibiste.");
            } else if (error.code === "auth/weak-password") {
                setError("La contraseña debe tener al menos 6 caracteres.");
            } else {
                setError("Error al restablecer la contraseña. Por favor, intenta de nuevo.");
            }
        }
    };

    return (
        <div className="reset-password-container">
            <div className="reset-password-card">
                {success ? (
                    <p className="reset-password-success">
                        ¡Contraseña restablecida con éxito! Volviendo a iniciar sesion...
                    </p>
                ) : (
                    <>
                        <h2 className="reset-password-title">Crea una nueva contraseña</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label className="reset-password-label">Nueva contraseña</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="reset-password-input"
                                />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label className="reset-password-label">Confirmar contraseña</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    className="reset-password-input"
                                />
                            </div>
                            {error && <p className="reset-password-error">{error}</p>}
                            <button
                                type="submit"
                                disabled={isSubmitDisabled}
                                className="reset-password-button"
                            >
                                Restablecer contraseña
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ResetPasswordPage;