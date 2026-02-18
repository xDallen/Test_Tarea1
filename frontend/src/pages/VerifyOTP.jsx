import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyOTP } from '../services/api';

const VerifyOTP = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const inputRefs = useRef([]);

    useEffect(() => {
        // Verificar que venimos del login
        const userId = localStorage.getItem('temp_user_id');
        const email = localStorage.getItem('temp_user_email');

        if (!userId) {
            navigate('/login');
            return;
        }

        setUserEmail(email);

        // Auto-focus en el primer input
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, [navigate]);

    const handleChange = (index, value) => {
        // Solo permitir números
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        // Auto-focus al siguiente input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Backspace: volver al input anterior
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        // Permitir pegar código
        if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            navigator.clipboard.readText().then(text => {
                const digits = text.replace(/\D/g, '').slice(0, 6).split('');
                const newOtp = [...otp];
                digits.forEach((digit, i) => {
                    if (i < 6) newOtp[i] = digit;
                });
                setOtp(newOtp);
                if (digits.length === 6) {
                    inputRefs.current[5]?.focus();
                }
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpCode = otp.join('');

        if (otpCode.length !== 6) {
            setError('Por favor ingresa el código completo de 6 dígitos');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const userId = localStorage.getItem('temp_user_id');
            const response = await verifyOTP(userId, otpCode);

            if (response.status === 'success') {
                // Limpiar datos temporales
                localStorage.removeItem('temp_user_id');
                localStorage.removeItem('temp_user_email');

                // Redirigir al dashboard
                navigate('/dashboard');
            } else {
                setError(response.message || 'Código incorrecto');
                setOtp(['', '', '', '', '', '']);
                inputRefs.current[0]?.focus();
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error al verificar el código');
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="text-center mb-3">
                    <h1 className="gradient-text">📧 Verificación OTP</h1>
                    <p className="text-muted">
                        Ingresa el código de 6 dígitos enviado a<br />
                        <strong>{userEmail}</strong>
                    </p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        justifyContent: 'center',
                        marginBottom: '2rem'
                    }}>
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={el => inputRefs.current[index] = el}
                                type="text"
                                inputMode="numeric"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                style={{
                                    width: '3rem',
                                    height: '3.5rem',
                                    textAlign: 'center',
                                    fontSize: '1.5rem',
                                    fontWeight: 'bold',
                                    padding: '0',
                                    background: digit ? 'rgba(102, 126, 234, 0.1)' : 'rgba(15, 23, 42, 0.6)',
                                    border: digit ? '2px solid var(--color-primary)' : '2px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-text)',
                                    transition: 'all 0.3s ease'
                                }}
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading || otp.join('').length !== 6}
                    >
                        {loading ? (
                            <>
                                <span className="loader" style={{ marginRight: '0.5rem' }}></span>
                                Verificando...
                            </>
                        ) : (
                            'Verificar Código'
                        )}
                    </button>
                </form>

                <div className="text-center mt-2">
                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                        ⏱️ El código expira en 5 minutos
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="btn btn-secondary"
                        style={{ marginTop: '1rem' }}
                    >
                        Volver al inicio de sesión
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
