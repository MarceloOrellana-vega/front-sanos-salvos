/**
 * constants.js
 * Fuente única de verdad para URLs y configuración global del proyecto.
 * Centralizar estas constantes evita valores "hardcodeados" dispersos en el código.
 */

/** URL base del Backend For Frontend (BFF). */
export const BFF_BASE_URL = 'http://localhost:8080/api/bff'

/** ID de usuario de prueba por defecto. */
export const USUARIO_ID_DEFAULT = 2

/** Tiempo máximo de espera para peticiones HTTP (en ms). */
export const REQUEST_TIMEOUT_MS = 10_000
