/**
 * bffService.js
 * Capa de servicio exclusiva para la comunicación con el Backend For Frontend (BFF).
 *
 * Responsabilidad única: realizar peticiones HTTP y transformar/propagar errores.
 * Los componentes React NO deben importar axios directamente; usan estas funciones.
 */

import axios from 'axios'
import { BFF_BASE_URL, REQUEST_TIMEOUT_MS } from '../utils/constants'

/** Instancia de Axios preconfigurada con base URL y timeout global. */
const bffClient = axios.create({
  baseURL: BFF_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

/**
 * Obtiene los datos del dashboard para un usuario específico.
 *
 * @param {number|string} usuarioId - ID del usuario a consultar.
 * @returns {Promise<{ usuario: object, reportes: object[] }>} Datos del dashboard.
 * @throws {Error} Error con mensaje descriptivo según el tipo de fallo de red.
 */
export const obtenerDashboardUsuario = async (usuarioId) => {
  try {
    const response = await bffClient.get(`/dashboard/${usuarioId}`)
    return response.data
  } catch (err) {
    // Timeout de red
    if (err.code === 'ECONNABORTED') {
      throw new Error('La solicitud tardó demasiado. Verifica que el servidor esté en línea.')
    }
    // El servidor respondió con un código de error (4xx / 5xx)
    if (err.response) {
      throw new Error(
        `Error del servidor: ${err.response.status} — ${err.response.statusText}`
      )
    }
    // La petición se envió pero no hubo respuesta (servidor caído)
    if (err.request) {
      throw new Error(
        `No se pudo conectar con el servidor. ¿Está ejecutándose en ${BFF_BASE_URL}?`
      )
    }
    // Error de configuración u otro inesperado
    throw new Error(`Error inesperado: ${err.message}`)
  }
}

/**
 * Registra un nuevo usuario en la base de datos a través del BFF.
 *
 * @param {object} usuario - Datos del nuevo usuario (nombre, email, password, rol).
 * @returns {Promise<object>} Datos del usuario registrado.
 */
export const crearUsuarioBff = async (usuario) => {
  try {
    const response = await bffClient.post('/dashboard/usuarios', usuario)
    return response.data
  } catch (err) {
    if (err.code === 'ECONNABORTED') {
      throw new Error('La solicitud tardó demasiado. Verifica que el servidor esté en línea.')
    }
    if (err.response) {
      throw new Error(
        `Error del servidor: ${err.response.status} — ${err.response.statusText}`
      )
    }
    if (err.request) {
      throw new Error(
        `No se pudo conectar con el servidor. ¿Está ejecutándose en ${BFF_BASE_URL}?`
      )
    }
    throw new Error(`Error inesperado: ${err.message}`)
  }
}

/**
 * Inicia sesión de un usuario contra el BFF.
 *
 * @param {object} credentials - Contiene el email y password del usuario.
 * @returns {Promise<object>} Datos del usuario autenticado.
 */
export const loginUsuarioBff = async (credentials) => {
  try {
    const response = await bffClient.post('/dashboard/login', credentials)
    return response.data
  } catch (err) {
    if (err.code === 'ECONNABORTED') {
      throw new Error('La solicitud tardó demasiado. Verifica que el servidor esté en línea.')
    }
    if (err.response) {
      if (err.response.status === 401) {
        throw new Error('Correo o contraseña incorrectos.')
      }
      throw new Error(
        `Error del servidor: ${err.response.status} — ${err.response.data?.message || err.response.statusText}`
      )
    }
    if (err.request) {
      throw new Error(
        `No se pudo conectar con el servidor. ¿Está ejecutándose en ${BFF_BASE_URL}?`
      )
    }
    throw new Error(`Error inesperado: ${err.message}`)
  }
}


