import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkSession, logout } from '../services/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserData = async () => {
            try {
                const response = await checkSession();
                if (response.status === 'success') {
                    setUser(response.data.user);
                } else {
                    navigate('/login');
                }
            } catch (error) {
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        loadUserData();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
            navigate('/login');
        }
    };

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loader"></div>
                <p className="text-muted">Cargando...</p>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--spacing-md)'
        }}>
            <div style={{
                background: 'rgba(30, 41, 59, 0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-xl)',
                maxWidth: '600px',
                width: '100%',
                boxShadow: 'var(--shadow-xl)',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    background: 'var(--gradient-primary)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.5rem',
                    margin: '0 auto 1.5rem',
                    boxShadow: 'var(--shadow-glow)'
                }}>
                    ✓
                </div>

                <h1 className="gradient-text mb-1">¡Bienvenido!</h1>
                <p className="text-muted mb-3">Has iniciado sesión exitosamente</p>

                <div style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-lg)',
                    textAlign: 'left'
                }}>
                    <h3 style={{ marginBottom: 'var(--spacing-sm)', fontSize: '1.1rem' }}>
                        📊 Información de la Sesión
                    </h3>
                    <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
                        <div>
                            <span className="text-muted">Email:</span>
                            <br />
                            <strong>{user?.email}</strong>
                        </div>
                        <div>
                            <span className="text-muted">ID de Usuario:</span>
                            <br />
                            <strong>#{user?.id}</strong>
                        </div>
                        <div>
                            <span className="text-muted">Estado:</span>
                            <br />
                            <span style={{ color: 'var(--color-success)' }}>
                                ● Autenticado
                            </span>
                        </div>
                    </div>
                </div>

                <div style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    border: '1px solid var(--color-primary)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-md)',
                    marginBottom: 'var(--spacing-lg)',
                    fontSize: '0.875rem'
                }}>
                    <p style={{ margin: 0 }}>
                        🔒 <strong>Sesión Segura:</strong> Tu cuenta está protegida con autenticación de dos factores mediante código OTP.
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="btn btn-secondary btn-block"
                >
                    Cerrar Sesión
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
