<?php
/**
 * Configuración de PHPMailer para envío de OTP
 * Requiere: composer require phpmailer/phpmailer
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/../vendor/autoload.php';

// ============================================
// CONFIGURACIÓN DE SMTP (Gmail)
// ============================================
// IMPORTANTE: Debes habilitar "Contraseñas de aplicación" en tu cuenta de Gmail
// Tutorial: https://support.google.com/accounts/answer/185833

define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'tu_email@gmail.com');  // CAMBIAR POR TU EMAIL
define('SMTP_PASSWORD', 'tu_contraseña_app');   // CAMBIAR POR CONTRASEÑA DE APLICACIÓN
define('SMTP_FROM_EMAIL', 'tu_email@gmail.com'); // CAMBIAR POR TU EMAIL
define('SMTP_FROM_NAME', 'Sistema de Autenticación OTP');

/**
 * Envía un código OTP por correo electrónico
 * 
 * @param string $toEmail Email del destinatario
 * @param string $toName Nombre del destinatario
 * @param string $otpCode Código OTP de 6 dígitos
 * @return bool True si se envió correctamente, False en caso contrario
 */
function sendOTP($toEmail, $toName, $otpCode) {
    $mail = new PHPMailer(true);
    
    try {
        // Configuración del servidor SMTP
        $mail->isSMTP();
        $mail->Host = SMTP_HOST;
        $mail->SMTPAuth = true;
        $mail->Username = SMTP_USERNAME;
        $mail->Password = SMTP_PASSWORD;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = SMTP_PORT;
        $mail->CharSet = 'UTF-8';
        
        // Configuración del remitente y destinatario
        $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
        $mail->addAddress($toEmail, $toName);
        
        // Contenido del correo
        $mail->isHTML(true);
        $mail->Subject = 'Tu código de verificación OTP';
        
        // Plantilla HTML del correo
        $mail->Body = '
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    max-width: 600px;
                    margin: 50px auto;
                    background-color: #ffffff;
                    border-radius: 10px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                    overflow: hidden;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                }
                .content {
                    padding: 40px 30px;
                    text-align: center;
                }
                .otp-code {
                    font-size: 36px;
                    font-weight: bold;
                    color: #667eea;
                    letter-spacing: 8px;
                    margin: 30px 0;
                    padding: 20px;
                    background-color: #f8f9fa;
                    border-radius: 8px;
                    display: inline-block;
                }
                .footer {
                    background-color: #f8f9fa;
                    padding: 20px;
                    text-align: center;
                    font-size: 12px;
                    color: #6c757d;
                }
                .warning {
                    color: #dc3545;
                    font-size: 14px;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔐 Código de Verificación</h1>
                </div>
                <div class="content">
                    <p>Hola <strong>' . htmlspecialchars($toName) . '</strong>,</p>
                    <p>Has solicitado iniciar sesión en tu cuenta. Usa el siguiente código para completar la verificación:</p>
                    
                    <div class="otp-code">' . $otpCode . '</div>
                    
                    <p>Este código expirará en <strong>5 minutos</strong>.</p>
                    
                    <p class="warning">⚠️ Si no solicitaste este código, ignora este mensaje.</p>
                </div>
                <div class="footer">
                    <p>Este es un correo automático, por favor no respondas.</p>
                    <p>&copy; ' . date('Y') . ' Sistema de Autenticación OTP</p>
                </div>
            </div>
        </body>
        </html>
        ';
        
        // Versión de texto plano
        $mail->AltBody = "Tu código de verificación OTP es: $otpCode\n\n"
                       . "Este código expirará en 5 minutos.\n"
                       . "Si no solicitaste este código, ignora este mensaje.";
        
        $mail->send();
        return true;
        
    } catch (Exception $e) {
        error_log("Error al enviar OTP: {$mail->ErrorInfo}");
        return false;
    }
}
