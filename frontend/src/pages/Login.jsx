import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Todos los campos son requeridos');
            return;
        }

        setLoading(true);

        try {
            const response = await login(formData.email, formData.password);

            if (response.status === 'success') {
                // Guardar user_id temporalmente para la verificación OTP
                localStorage.setItem('temp_user_id', response.data.user_id);
                localStorage.setItem('temp_user_email', response.data.email);

                // Redirigir a verificación OTP
                navigate('/verify-otp');
            } else {
                setError(response.message || 'Error al iniciar sesión');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error de conexión con el servidor');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="text-center mb-3">
                    <h1 className="gradient-text">🔑 Inicio de Sesión</h1>
                    <p className="text-muted">Ingresa tus credenciales</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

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
                            autoFocus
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
                            placeholder="Tu contraseña"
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
                                Verificando...
                            </>
                        ) : (
                            'Continuar'
                        )}
                    </button>
                </form>

                <div className="text-center mt-2">
                    <p className="text-muted">
                        ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
                    </p>
                </div>

                <div className="alert alert-info mt-2" style={{ fontSize: '0.8rem' }}>
                    💡 <strong>Nota:</strong> Después de ingresar tus credenciales, recibirás un código de verificación en tu correo electrónico.
                </div>
            </div>
        </div>
    );
};

export default Login;
