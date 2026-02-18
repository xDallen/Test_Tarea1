# 🔐 Sistema de Autenticación OTP y Auditoría

Sistema completo de autenticación con código OTP (One-Time Password) enviado por correo electrónico. Desarrollado con **React** (frontend) y **PHP nativo** (backend), utilizando **MySQL** como base de datos.

## 📋 Características

✅ **Registro de usuarios** con validación de contraseñas  
✅ **Autenticación de dos factores** mediante código OTP de 6 dígitos  
✅ **Envío de correos** vía SMTP (Gmail) con PHPMailer  
✅ **Sistema de auditoría** completo de todas las acciones  
✅ **Sesiones seguras** con cookies HttpOnly  
✅ **Interfaz moderna** con diseño premium y animaciones  
✅ **Protección contra ataques** (SQL Injection, XSS, fuerza bruta)

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **PHP 7.4+** (nativo, sin frameworks)
- **MySQL** (base de datos)
- **PHPMailer 6.x** (envío de correos SMTP)
- **PDO** (prepared statements para seguridad)

### Frontend
- **React 18**
- **Vite** (bundler)
- **React Router** (navegación)
- **Axios** (peticiones HTTP)

---

## 📁 Estructura del Proyecto

```
Tarea_01/
├── backend/
│   ├── api/
│   │   ├── registro.php          # Endpoint de registro
│   │   ├── login.php              # Endpoint de login (envía OTP)
│   │   ├── verificar_otp.php     # Endpoint de verificación OTP
│   │   ├── check_session.php     # Verificar sesión activa
│   │   └── logout.php             # Cerrar sesión
│   ├── config/
│   │   ├── config.php             # Configuración de BD y CORS
│   │   └── mail_config.php        # Configuración de PHPMailer
│   ├── database/
│   │   └── database.sql           # Script de creación de BD
│   └── composer.json              # Dependencias PHP
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ProtectedRoute.jsx # Componente de ruta protegida
    │   ├── pages/
    │   │   ├── Register.jsx       # Página de registro
    │   │   ├── Login.jsx          # Página de login
    │   │   ├── VerifyOTP.jsx      # Página de verificación OTP
    │   │   └── Dashboard.jsx      # Dashboard protegido
    │   ├── services/
    │   │   └── api.js             # Servicio de API (Axios)
    │   ├── App.jsx                # Componente principal
    │   ├── main.jsx               # Punto de entrada
    │   └── index.css              # Estilos globales
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Instalación y Configuración

### **Paso 1: Requisitos Previos**

Asegúrate de tener instalado:

- ✅ **XAMPP** (Apache + MySQL + PHP)
  - Descarga: https://www.apachefriends.org/
- ✅ **Node.js** (versión 16 o superior)
  - Descarga: https://nodejs.org/
- ✅ **Composer** (gestor de dependencias PHP)
  - Descarga: https://getcomposer.org/
- ✅ **Cuenta de Gmail** con contraseña de aplicación habilitada

---

### **Paso 2: Configurar XAMPP**

1. **Inicia XAMPP Control Panel**
2. **Inicia los servicios:**
   - ✅ Apache
   - ✅ MySQL

3. **Verifica que funcionen:**
   - Abre tu navegador y ve a: `http://localhost`
   - Deberías ver la página de bienvenida de XAMPP

---

### **Paso 3: Crear la Base de Datos**

1. **Abre phpMyAdmin:**
   - Ve a: `http://localhost/phpmyadmin`

2. **Importa el script SQL:**
   - Haz clic en la pestaña **"SQL"**
   - Copia y pega el contenido del archivo `backend/database/database.sql`
   - Haz clic en **"Continuar"**

3. **Verifica la creación:**
   - Deberías ver la base de datos `otp_auth_system` con 3 tablas:
     - `users`
     - `otp_codes`
     - `audit_logs`

---

### **Paso 4: Configurar el Backend PHP**

#### 4.1. Instalar Dependencias PHP

Abre una terminal en la carpeta `backend/` y ejecuta:

```bash
cd C:\Users\user\Desktop\Tarea_01\backend
composer install
```

Esto instalará **PHPMailer** automáticamente.

#### 4.2. Configurar Base de Datos

Abre el archivo `backend/config/config.php` y verifica/edita:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'otp_auth_system');
define('DB_USER', 'root');      // Usuario de MySQL (por defecto 'root')
define('DB_PASS', '');          // Contraseña (vacía por defecto en XAMPP)
```

#### 4.3. Configurar Correo SMTP (Gmail)

**⚠️ IMPORTANTE:** Debes habilitar "Contraseñas de aplicación" en tu cuenta de Gmail.

**Cómo obtener una contraseña de aplicación:**

1. Ve a tu cuenta de Google: https://myaccount.google.com/
2. Selecciona **"Seguridad"**
3. En **"Cómo inicias sesión en Google"**, selecciona **"Verificación en dos pasos"** (debes habilitarla)
4. Al final de la página, selecciona **"Contraseñas de aplicaciones"**
5. Genera una nueva contraseña para **"Correo"** y **"Otro (nombre personalizado)"**
6. Copia la contraseña generada (16 caracteres)

**Edita el archivo `backend/config/mail_config.php`:**

```php
define('SMTP_USERNAME', 'tu_email@gmail.com');        // Tu email de Gmail
define('SMTP_PASSWORD', 'xxxx xxxx xxxx xxxx');       // Contraseña de aplicación
define('SMTP_FROM_EMAIL', 'tu_email@gmail.com');      // Tu email de Gmail
```

---

### **Paso 5: Configurar el Frontend React**

#### 5.1. Instalar Dependencias

Abre una terminal en la carpeta `frontend/` y ejecuta:

```bash
cd C:\Users\user\Desktop\Tarea_01\frontend
npm install
```

#### 5.2. Verificar Configuración del Proxy

Abre `frontend/vite.config.js` y verifica que la ruta del proxy sea correcta:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '/Tarea_01/backend/api')
  }
}
```

**Nota:** Si tu carpeta del proyecto NO está en `C:\xampp\htdocs\Tarea_01`, ajusta la ruta en `rewrite`.

---

### **Paso 6: Copiar el Proyecto a XAMPP (Importante)**

Para que PHP pueda servir el backend, debes copiar la carpeta del proyecto a la carpeta de XAMPP:

```bash
# Opción 1: Copiar manualmente
# Copia la carpeta Tarea_01 a: C:\xampp\htdocs\

# Opción 2: Crear enlace simbólico (como administrador)
mklink /D C:\xampp\htdocs\Tarea_01 C:\Users\user\Desktop\Tarea_01
```

**Verifica que funcione:**
- Abre: `http://localhost/Tarea_01/backend/api/check_session.php`
- Deberías ver un JSON con error (es normal, no hay sesión activa)

---

## ▶️ Ejecutar el Proyecto

### **1. Asegúrate de que XAMPP esté corriendo**
- ✅ Apache: Running
- ✅ MySQL: Running

### **2. Inicia el servidor de desarrollo de React**

Abre una terminal en `frontend/`:

```bash
cd C:\Users\user\Desktop\Tarea_01\frontend
npm run dev
```

Deberías ver algo como:

```
  VITE v5.1.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### **3. Abre tu navegador**

Ve a: **http://localhost:3000**

---

## 🎯 Flujo de Uso

### **1. Registro de Usuario**

1. Ve a `http://localhost:3000/register`
2. Ingresa un email y contraseña (mínimo 8 caracteres, 1 mayúscula, 1 número)
3. Haz clic en **"Crear Cuenta"**
4. Serás redirigido al login

### **2. Inicio de Sesión**

1. Ve a `http://localhost:3000/login`
2. Ingresa tu email y contraseña
3. Haz clic en **"Continuar"**
4. Se enviará un código OTP a tu correo

### **3. Verificación OTP**

1. Revisa tu correo electrónico
2. Copia el código de 6 dígitos
3. Ingrésalo en la página de verificación
4. Haz clic en **"Verificar Código"**

### **4. Dashboard**

1. Tras verificar el OTP, accederás al dashboard
2. Verás tu información de usuario
3. Puedes cerrar sesión con el botón **"Cerrar Sesión"**

---

## 🔒 Características de Seguridad

✅ **Contraseñas hasheadas** con bcrypt  
✅ **Prepared Statements** (prevención de SQL Injection)  
✅ **Cookies HttpOnly** (prevención de XSS)  
✅ **Validación de entrada** en frontend y backend  
✅ **Códigos OTP con expiración** (5 minutos)  
✅ **Códigos de un solo uso** (no reutilizables)  
✅ **Sistema de auditoría** completo  
✅ **CORS configurado** correctamente  

---

## 📊 Base de Datos

### Tabla: `users`
| Campo          | Tipo         | Descripción                    |
|----------------|--------------|--------------------------------|
| id             | INT          | ID único del usuario           |
| email          | VARCHAR(255) | Email único                    |
| password_hash  | VARCHAR(255) | Contraseña hasheada (bcrypt)   |
| created_at     | TIMESTAMP    | Fecha de registro              |

### Tabla: `otp_codes`
| Campo      | Tipo         | Descripción                    |
|------------|--------------|--------------------------------|
| id         | INT          | ID único del código            |
| user_id    | INT          | FK a users                     |
| code       | VARCHAR(6)   | Código OTP de 6 dígitos        |
| expires_at | DATETIME     | Fecha de expiración            |
| used       | TINYINT(1)   | 0 = no usado, 1 = usado        |
| created_at | TIMESTAMP    | Fecha de creación              |

### Tabla: `audit_logs`
| Campo      | Tipo         | Descripción                    |
|------------|--------------|--------------------------------|
| id         | INT          | ID único del log               |
| user_id    | INT          | ID del usuario (nullable)      |
| action     | VARCHAR(50)  | Acción realizada               |
| ip_address | VARCHAR(45)  | IP del cliente                 |
| details    | TEXT         | Detalles en JSON               |
| created_at | TIMESTAMP    | Fecha de la acción             |

---

## 🐛 Solución de Problemas

### **Error: "Failed to resolve import 'react'"**
```bash
cd frontend
npm install
```

### **Error: "Class 'PHPMailer' not found"**
```bash
cd backend
composer install
```

### **Error: "Connection refused" en API**
- Verifica que Apache esté corriendo en XAMPP
- Verifica que la carpeta esté en `C:\xampp\htdocs\Tarea_01`
- Verifica la configuración del proxy en `vite.config.js`

### **No llega el correo OTP**
- Verifica que hayas configurado correctamente `mail_config.php`
- Verifica que uses una **contraseña de aplicación** de Gmail (no tu contraseña normal)
- Revisa la carpeta de spam
- Verifica los logs de PHP en `C:\xampp\php\logs\php_error_log`

### **Error: "Access to XMLHttpRequest has been blocked by CORS"**
- Verifica que `config.php` tenga configurado CORS correctamente
- Asegúrate de que el frontend esté en `http://localhost:3000`

---

## 📝 API Endpoints

### **POST** `/api/registro.php`
Registra un nuevo usuario.

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "Password123"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Usuario registrado exitosamente",
  "data": { "user_id": 1 }
}
```

---

### **POST** `/api/login.php`
Inicia sesión y envía código OTP.

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "Password123"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Código OTP enviado a tu correo",
  "data": {
    "user_id": 1,
    "email": "usuario@example.com"
  }
}
```

---

### **POST** `/api/verificar_otp.php`
Verifica el código OTP.

**Request:**
```json
{
  "user_id": 1,
  "otp_code": "123456"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "¡Autenticación completada con éxito!",
  "data": {
    "user": {
      "id": 1,
      "email": "usuario@example.com"
    }
  }
}
```

---

### **GET** `/api/check_session.php`
Verifica si hay sesión activa.

**Response:**
```json
{
  "status": "success",
  "message": "Sesión activa",
  "data": {
    "user": {
      "id": 1,
      "email": "usuario@example.com"
    }
  }
}
```

---

### **POST** `/api/logout.php`
Cierra la sesión.

**Response:**
```json
{
  "status": "success",
  "message": "Sesión cerrada exitosamente"
}
```

---

## 📸 Capturas de Pantalla

El sistema incluye:

- 🎨 **Diseño moderno** con gradientes y glassmorphism
- ✨ **Animaciones suaves** en todas las interacciones
- 📱 **Diseño responsive** para móvil y desktop
- 🌙 **Tema oscuro** premium
- 🎯 **Indicador de fortaleza** de contraseña
- ⌨️ **Navegación automática** entre inputs de OTP
- 📋 **Soporte para pegar** códigos OTP

---

## 👨‍💻 Autor

Desarrollado como proyecto académico para la materia de Seguridad Informática.

**Fecha:** 16 de febrero de 2026  
**Versión:** 1.0

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

## 🙏 Agradecimientos

- **PHPMailer** por la librería de envío de correos
- **React** y **Vite** por el ecosistema frontend
- **XAMPP** por el entorno de desarrollo local

---

## 📚 Recursos Adicionales

- [Documentación de PHPMailer](https://github.com/PHPMailer/PHPMailer)
- [Documentación de React](https://react.dev/)
- [Documentación de Vite](https://vitejs.dev/)
- [Contraseñas de aplicación de Google](https://support.google.com/accounts/answer/185833)

---

**¡Listo! 🎉** Ahora tienes un sistema completo de autenticación con OTP funcionando.
