import axios from 'axios';

// Configuración base de Axios
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true  // Importante para enviar cookies de sesión
});

// ============================================
// SERVICIOS DE API
// ============================================

/**
 * Registrar nuevo usuario
 */
export const register = async (email, password) => {
    const response = await api.post('/registro.php', { email, password });
    return response.data;
};

/**
 * Iniciar sesión (Fase 1 - Credenciales)
 */
export const login = async (email, password) => {
    const response = await api.post('/login.php', { email, password });
    return response.data;
};

/**
 * Verificar código OTP (Fase 2)
 */
export const verifyOTP = async (userId, otpCode) => {
    const response = await api.post('/verificar_otp.php', {
        user_id: userId,
        otp_code: otpCode
    });
    return response.data;
};

/**
 * Verificar sesión activa
 */
export const checkSession = async () => {
    const response = await api.get('/check_session.php');
    return response.data;
};

/**
 * Cerrar sesión
 */
export const logout = async () => {
    const response = await api.post('/logout.php');
    return response.data;
};

export default api;
