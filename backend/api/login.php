<?php
/**
 * API Endpoint: Inicio de Sesión (Fase 1 - Credenciales)
 * Método: POST
 * Parámetros: email, password
 * Retorna: user_id (para vincular con verificación OTP)
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/mail_config.php';

// Solo permitir método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse('error', 'Método no permitido');
}

// Obtener datos del request
$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

// Validación de campos
if (empty($email) || empty($password)) {
    sendResponse('error', 'Email y contraseña son requeridos');
}

try {
    // Buscar usuario por email
    $stmt = $pdo->prepare("SELECT id, email, password_hash FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    // Verificar si el usuario existe
    if (!$user) {
        // Registrar intento fallido
        logAudit($pdo, null, 'LOGIN_FAILED', [
            'email' => $email,
            'reason' => 'Usuario no encontrado'
        ]);
        sendResponse('error', 'Credenciales incorrectas');
    }
    
    // Verificar contraseña
    if (!password_verify($password, $user['password_hash'])) {
        // Registrar intento fallido
        logAudit($pdo, $user['id'], 'LOGIN_FAILED', [
            'email' => $email,
            'reason' => 'Contraseña incorrecta'
        ]);
        sendResponse('error', 'Credenciales incorrectas');
    }
    
    // Generar código OTP de 6 dígitos
    $otpCode = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    
    // Calcular tiempo de expiración (5 minutos)
    $expiresAt = date('Y-m-d H:i:s', time() + (OTP_EXPIRY_MINUTES * 60));
    
    // Invalidar códigos OTP anteriores del usuario
    $stmt = $pdo->prepare("UPDATE otp_codes SET used = 1 WHERE user_id = ? AND used = 0");
    $stmt->execute([$user['id']]);
    
    // Guardar OTP en base de datos
    $stmt = $pdo->prepare(
        "INSERT INTO otp_codes (user_id, code, expires_at) VALUES (?, ?, ?)"
    );
    $stmt->execute([$user['id'], $otpCode, $expiresAt]);
    
    // Enviar OTP por correo
    $emailSent = sendOTP($user['email'], $email, $otpCode);
    
    if (!$emailSent) {
        sendResponse('error', 'Error al enviar el código OTP. Verifica la configuración de correo.');
    }
    
    // Registrar login exitoso (credenciales correctas)
    logAudit($pdo, $user['id'], 'LOGIN_ATTEMPT_SUCCESS', [
        'email' => $email,
        'otp_sent' => true
    ]);
    
    sendResponse('success', 'Código OTP enviado a tu correo', [
        'user_id' => $user['id'],
        'email' => $user['email']
    ]);
    
} catch (PDOException $e) {
    error_log("Error en login: " . $e->getMessage());
    sendResponse('error', 'Error al procesar inicio de sesión');
}
