import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validaciones frontend
        if (!formData.email || !formData.password || !formData.confirmPassword) {
            setError('Todos los campos son requeridos');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden');
            return;
        }

        if (formData.password.length < 8) {
            setError('La contraseña debe tener al menos 8 caracteres');
            return;
        }

        setLoading(true);

        try {
            const response = await register(formData.email, formData.password);

            if (response.status === 'success') {
                setSuccess('¡Registro exitoso! Redirigiendo al inicio de sesión...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(response.message || 'Error al registrar usuario');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error de conexión con el servidor');
        } finally {
            setLoading(false);
        }
    };

    const passwordStrength = getPasswordStrength(formData.password);
    const strengthColors = ['#ef4444', '#f59e0b', '#eab308', '#10b981'];
    const strengthLabels = ['Débil', 'Media', 'Buena', 'Fuerte'];

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="text-center mb-3">
                    <h1 className="gradient-text">🔐 Registro</h1>
                    <p className="text-muted">Crea tu cuenta para comenzar</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="tu@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Mínimo 8 caracteres"
                            required
                        />
                        {formData.password && (
                            <div style={{ marginTop: '0.5rem' }}>
                                <div style={{
                                    height: '4px',
                                    background: '#1e293b',
                                    borderRadius: '2px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(passwordStrength / 4) * 100}%`,
                                        height: '100%',
                                        background: strengthColors[passwordStrength - 1] || '#ef4444',
                                        transition: 'all 0.3s ease'
                                    }}></div>
                                </div>
                                <p style={{
                                    fontSize: '0.75rem',
                                    marginTop: '0.25rem',
                                    color: strengthColors[passwordStrength - 1] || '#ef4444'
                                }}>
                                    Fortaleza: {strengthLabels[passwordStrength - 1] || 'Muy débil'}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Repite tu contraseña"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="loader" style={{ marginRight: '0.5rem' }}></span>
                                Registrando...
                            </>
                        ) : (
                            'Crear Cuenta'
                        )}
                    </button>
                </form>

                <div className="text-center mt-2">
                    <p className="text-muted">
                        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
