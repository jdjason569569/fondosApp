# FondosApp - Gestión de Fondos de Inversión

Este proyecto es una aplicación web moderna desarrollada en **Angular** para la gestión y exploración de fondos de inversión. Permite a los usuarios visualizar su saldo, suscribirse a fondos, cancelar suscripciones y llevar un historial detallado de sus transacciones.

## 🚀 Pasos para Lanzar el Proyecto

Sigue estos pasos detallados para configurar y ejecutar la aplicación en tu entorno local.

### 1. Requisitos Previos

Asegúrate de tener instalado lo siguiente:
*   **Node.js**: Versión 16 o superior. [Descargar Node.js](https://nodejs.org/)
*   **npm**: Incluido con Node.js.
*   **Angular CLI**: (Opcional) Puedes instalarlo globalmente con `npm install -g @angular/cli`.

### 2. Clonar e Instalar Dependencias

Abre una terminal y navega hasta la carpeta del proyecto. Luego, instala las librerías necesarias:

```bash
# Navegar al directorio del proyecto
cd fondos

# Instalar dependencias
npm install
```

### 3. Ejecutar el Servidor de Desarrollo

Inicia la aplicación localmente. Una vez que el proceso termine, la app estará disponible en tu navegador.

```bash
# Opción 1: Usando npm (recomendado)
npm start

# Opción 2: Usando Angular CLI directamente
ng serve
```

**URL de acceso:** `http://localhost:4200/`

La aplicación se recargará automáticamente cada vez que guardes cambios en los archivos fuente.

### 4. Ejecutar Pruebas Unitarias

Para asegurar que todo funciona correctamente, puedes ejecutar la suite de pruebas (actualmente 32 pruebas exitosas):

```bash
# Ejecutar pruebas con Karma
npm test
```

Para entornos de integración continua (CI), puedes usar:
`npx ng test --watch=false --browsers=ChromeHeadless`

---

## 🛠️ Tecnologías Utilizadas

*   **Angular 16**: Framework principal.
*   **ngx-translate**: Soporte para internacionalización (i18n) en Inglés y Español.
*   **CSS Moderno**: Diseño premium con efectos de desenfoque (glassmorphism) y animaciones.
*   **RxJS**: Gestión de estados reactivos y flujos de datos para balances y fondos.

---

## 🌍 Internacionalización (i18n)

La aplicación soporta múltiples idiomas. Los archivos de traducción se encuentran en `src/assets/i18n/`.
*   Para añadir un nuevo idioma, crea un archivo `.json` (ej: `fr.json`) y configúralo en `app.component.ts`.
*   El selector de idiomas se encuentra en la barra de navegación (Navbar).

---

## 📦 Construcción para Producción

Para generar una versión optimizada para despliegue:

```bash
npm run build
```

Los archivos resultantes se guardarán en la carpeta `dist/fondos-app/`.
