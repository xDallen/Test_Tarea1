<?php
/**
 * API Endpoint: Cerrar Sesión
 * Método: POST
 */

require_once __DIR__ . '/../config/config.php';

// Solo permitir método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse('error', 'Método no permitido');
}

// Registrar logout si hay sesión activa
if (isset($_SESSION['user_id'])) {
    logAudit($pdo, $_SESSION['user_id'], 'LOGOUT', [
        'email' => $_SESSION['user_email'] ?? null
    ]);
}

// Destruir sesión
session_unset();
session_destroy();

// Limpiar cookie de sesión
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time() - 3600, '/');
}

sendResponse('success', 'Sesión cerrada exitosamente');
