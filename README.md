# 🐾 Sanos y Salvos — Frontend React & Vite

Sanos y Salvos es una moderna plataforma de reporte y localización de mascotas perdidas y encontradas. Esta interfaz de usuario está desarrollada con un enfoque de alto nivel visual en modo oscuro, utilizando React 18, Vite 6 y Axios para una comunicación fluida con el Backend For Frontend (BFF).

---

## 🎨 Arquitectura Visual y Diseño Premium

El frontend ha sido diseñado bajo los estándares modernos de desarrollo de interfaces web con los siguientes pilares de diseño:

- **Single Page Application (SPA)**: Navegación instantánea de extremo a extremo sin recargas de página, gestionada mediante `react-router-dom`.
- **Modo Oscuro Nativo**: Interfaz inmersiva diseñada desde cero con una paleta de colores contrastantes y sofisticados (tonos HSL oscuros, luces de acento en tonos violetas y rosas).
- **Glassmorphism Estético**: Componentes clave como el encabezado (`Navbar`) y las tarjetas de formularios implementan fondos translúcidos (`backdrop-filter: blur(20px)`) con bordes semi-transparentes para un look premium.
- **Diseño 100% Responsivo**: Layout flexible adaptado de forma óptima para teléfonos inteligentes, tablets y ordenadores mediante CSS Grid y Flexbox.
- **Micro-animaciones Interactivas**: Hover de botones con efecto neon-glow, tarjetas que flotan al pasar el cursor y transiciones suaves en alertas y cambios de formulario.

---

## 🛡️ Control de Acceso Basado en Roles (RBAC)

La interfaz de usuario de **Sanos y Salvos** reacciona de forma dinámica según el rol asignado al usuario logueado en la sesión (`data.usuario.rol`):

```
                       ┌─────────────────────────┐
                       │     Usuario Logueado    │
                       └────────────┬────────────┘
                                    │
                      ¿Es CLINICA / ADMIN el Rol?
                                    │
                    ┌───────────────┴───────────────┐
                   SÍ                              NO
                    │                               │
       ┌────────────▼────────────┐     ┌────────────▼────────────┐
       │ Panel de Control Clínico │     │    Panel de Dueño       │
       │  - Quick Actions        │     │  - Mis Reportes Activos │
       │  - Registro sin ID      │     │  - Crear nuevo reporte  │
       │  - Escaneo Microchip    │     │  - Lista de mascotas    │
       │  - Mapa de Extravíos    │     │    propias              │
       │  - Reportes de la Com.  │     └─────────────────────────┘
       └─────────────────────────┘
```

### 1. Panel de Dueño (Usuario General)
Orientado a dueños que buscan o reportan extravíos:
- Muestra una grilla con las mascotas reportadas por el usuario logueado.
- Permite la creación y guardado de reportes individuales enviando latitud, longitud y detalles del extravío al microservicio.

### 2. Panel de Administración de Clínica (Clínicas y Administradores)
Muta la interfaz hacia una consola de administración profesional que ofrece:
- **Quick Action Cards**: Accesos directos e interactivos con respuesta visual instantánea:
  - *Registrar Ingreso sin ID*: Simula el formulario de ingreso de mascotas sin chip.
  - *Ver Mapa de Extravíos*: Simula el microservicio de geolocalización.
  - *Escanear Microchip*: Simula la conexión de hardware para buscar el ID de la mascota.
- **Lista Global de la Comunidad**: Una tabla interactiva de lectura rápida que lista los reportes de mascotas más recientes en la comunidad con badges y tiempos relativos de actualización.

---

## 📋 Requisitos Previos

Antes de ejecutar este proyecto, asegúrate de cumplir con las siguientes dependencias locales instaladas:

- **Node.js**: Versión `18.x` o superior.
- **NPM**: Versión `9.x` o superior.
- **BFF (Backend For Frontend)**: Debe estar compilado y ejecutándose en `http://localhost:8080`.
- **Servicios de Backend**: 
  - `ms-usuarios` corriendo en el puerto `8081` (con base de datos MySQL conectada).
  - `ms-mascotas` corriendo en el puerto `8082`.

---

## 🚀 Instalación y Ejecución

Sigue estos pasos para instalar y poner en marcha la aplicación:

### 1. Clonar o acceder al directorio del proyecto
```bash
cd front-sanos-y-salvos
```

### 2. Instalar dependencias
Instala los paquetes necesarios definidos en el `package.json`:
```bash
npm install
```

### 3. Iniciar el servidor de desarrollo
Levanta el compilador Vite en modo local:
```bash
npm run dev
```

La aplicación compilará los módulos e iniciará el servidor. Puedes abrirla en tu navegador en:
👉 **[http://localhost:5173](http://localhost:5173)**

### 4. Compilar para producción (Opcional)
Si deseas generar la compilación estática optimizada para su despliegue:
```bash
npm run build
```
Los archivos HTML, CSS y JS listos para producción se alojarán en la carpeta `dist/`.

---

## 🛠️ Estructura del Código Fuente

- `src/App.jsx`: Configura las rutas principales de navegación de la aplicación (`/`, `/login`, `/crear-reporte`).
- `src/components/Layout.jsx`: Estructura general de la página que oculta/muestra el Navbar y Footer dinámicamente según la ruta.
- `src/components/Navbar.jsx`: Barra superior interactiva con enlace de Cierre de Sesión.
- `src/pages/Login.jsx`: Formulario premium unificado de inicio de sesión y registro de cuentas.
- `src/pages/Dashboard.jsx`: Controlador y vista principal del panel de control que implementa la separación por roles (RBAC).

---

*© 2026 Sanos y Salvos — Reuniendo mascotas con sus familias* 🐾
