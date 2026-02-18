<?php
/**
 * API Endpoint: Verificación de OTP (Fase 2)
 * Método: POST
 * Parámetros: user_id, otp_code
 */

require_once __DIR__ . '/../config/config.php';

// Solo permitir método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse('error', 'Método no permitido');
}

// Obtener datos del request
$data = json_decode(file_get_contents('php://input'), true);
$userId = $data['user_id'] ?? '';
$otpCode = $data['otp_code'] ?? '';

// Validación de campos
if (empty($userId) || empty($otpCode)) {
    sendResponse('error', 'User ID y código OTP son requeridos');
}

// Validar formato del código (6 dígitos)
if (!preg_match('/^\d{6}$/', $otpCode)) {
    sendResponse('error', 'Formato de código OTP inválido');
}

try {
    // Buscar código OTP válido
    $stmt = $pdo->prepare(
        "SELECT id, code, expires_at, used 
         FROM otp_codes 
         WHERE user_id = ? AND code = ? 
         ORDER BY created_at DESC 
         LIMIT 1"
    );
    $stmt->execute([$userId, $otpCode]);
    $otpRecord = $stmt->fetch();
    
    // Verificar si el código existe
    if (!$otpRecord) {
        logAudit($pdo, $userId, 'OTP_VERIFICATION_FAILED', [
            'reason' => 'Código no encontrado'
        ]);
        sendResponse('error', 'El código es incorrecto');
    }
    
    // Verificar si el código ya fue usado
    if ($otpRecord['used'] == 1) {
        logAudit($pdo, $userId, 'OTP_VERIFICATION_FAILED', [
            'reason' => 'Código ya utilizado'
        ]);
        sendResponse('error', 'Este código ya ha sido utilizado');
    }
    
    // Verificar si el código expiró
    $now = new DateTime();
    $expiresAt = new DateTime($otpRecord['expires_at']);
    
    if ($now > $expiresAt) {
        logAudit($pdo, $userId, 'OTP_VERIFICATION_FAILED', [
            'reason' => 'Código expirado'
        ]);
        sendResponse('error', 'El código ha expirado. Solicita uno nuevo.');
    }
    
    // Marcar código como usado
    $stmt = $pdo->prepare("UPDATE otp_codes SET used = 1 WHERE id = ?");
    $stmt->execute([$otpRecord['id']]);
    
    // Obtener información del usuario
    $stmt = $pdo->prepare("SELECT id, email FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch();
    
    // Iniciar sesión PHP
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['logged_in'] = true;
    $_SESSION['login_time'] = time();
    
    // Registrar verificación exitosa
    logAudit($pdo, $userId, 'OTP_VERIFICATION_SUCCESS', [
        'email' => $user['email']
    ]);
    
    sendResponse('success', '¡Autenticación completada con éxito!', [
        'user' => [
            'id' => $user['id'],
            'email' => $user['email']
        ]
    ]);
    
} catch (PDOException $e) {
    error_log("Error en verificación OTP: " . $e->getMessage());
    sendResponse('error', 'Error al verificar código OTP');
}
