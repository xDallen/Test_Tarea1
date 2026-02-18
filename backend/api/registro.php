<?php
/**
 * API Endpoint: Registro de Usuario
 * Método: POST
 * Parámetros: email, password
 */

require_once __DIR__ . '/../config/config.php';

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

// Validar formato de email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse('error', 'Formato de email inválido');
}

// Validar fortaleza de contraseña (mínimo 8 caracteres, 1 mayúscula, 1 número)
if (strlen($password) < 8) {
    sendResponse('error', 'La contraseña debe tener al menos 8 caracteres');
}

if (!preg_match('/[A-Z]/', $password)) {
    sendResponse('error', 'La contraseña debe contener al menos una mayúscula');
}

if (!preg_match('/[0-9]/', $password)) {
    sendResponse('error', 'La contraseña debe contener al menos un número');
}

try {
    // Verificar si el email ya existe
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        sendResponse('error', 'Este email ya está registrado');
    }
    
    // Hashear contraseña con bcrypt
    $passwordHash = password_hash($password, PASSWORD_BCRYPT);
    
    // Insertar usuario en la base de datos
    $stmt = $pdo->prepare(
        "INSERT INTO users (email, password_hash) VALUES (?, ?)"
    );
    $stmt->execute([$email, $passwordHash]);
    
    $userId = $pdo->lastInsertId();
    
    // Registrar en auditoría
    logAudit($pdo, $userId, 'USER_REGISTRATION', [
        'email' => $email
    ]);
    
    sendResponse('success', 'Usuario registrado exitosamente', [
        'user_id' => $userId
    ]);
    
} catch (PDOException $e) {
    error_log("Error en registro: " . $e->getMessage());
    sendResponse('error', 'Error al registrar usuario');
}
