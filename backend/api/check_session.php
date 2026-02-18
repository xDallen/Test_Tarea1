<?php
/**
 * API Endpoint: Verificar Sesión Activa
 * Método: GET
 * Retorna: Información del usuario si hay sesión activa
 */

require_once __DIR__ . '/../config/config.php';

// Solo permitir método GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse('error', 'Método no permitido');
}

// Verificar si hay sesión activa
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    http_response_code(401);
    sendResponse('error', 'No hay sesión activa');
}

// Verificar que la sesión no sea muy antigua (opcional: 24 horas)
$maxSessionTime = 24 * 60 * 60; // 24 horas en segundos
if (isset($_SESSION['login_time']) && (time() - $_SESSION['login_time']) > $maxSessionTime) {
    session_destroy();
    http_response_code(401);
    sendResponse('error', 'Sesión expirada');
}

// Retornar información del usuario
sendResponse('success', 'Sesión activa', [
    'user' => [
        'id' => $_SESSION['user_id'],
        'email' => $_SESSION['user_email']
    ]
]);
