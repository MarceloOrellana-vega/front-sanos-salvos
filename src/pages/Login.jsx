import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUsuarioBff, crearUsuarioBff } from '../services/bffService'
import './Login.css'

/**
 * Login Component — Unified Login and Account Creation (Registration) page.
 * Implements a premium glassmorphic visual aesthetic matching the dark mode style.
 */
const Login = () => {
  const navigate = useNavigate()
  const [isRegister, setIsRegister] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  // Form Fields
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rol, setRol] = useState('USER')

  const resetMessages = () => {
    setError(null)
    setSuccess(null)
  }

  const handleToggleMode = () => {
    setIsRegister(!isRegister)
    resetMessages()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    resetMessages()
    setLoading(true)

    // Validations
    if (isRegister && !nombre.trim()) {
      setError('Por favor, ingresa tu nombre.')
      setLoading(false)
      return
    }
    if (!email.trim() || !password) {
      setError('Por favor, completa todos los campos requeridos.')
      setLoading(false)
      return
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      setLoading(false)
      return
    }

    try {
      if (isRegister) {
        // Sign Up Flow
        const newUser = {
          nombre: nombre.trim(),
          email: email.trim().toLowerCase(),
          password,
          rol,
        }
        const createdUser = await crearUsuarioBff(newUser)
        setSuccess('¡Cuenta creada con éxito! Iniciando sesión…')
        
        // Auto-login after creation
        setTimeout(() => {
          localStorage.setItem('usuarioId', String(createdUser.id))
          navigate('/')
        }, 1500)
      } else {
        // Login Flow
        const credentials = {
          email: email.trim().toLowerCase(),
          password,
        }
        const user = await loginUsuarioBff(credentials)
        localStorage.setItem('usuarioId', String(user.id))
        setSuccess('¡Bienvenido de nuevo!')
        
        setTimeout(() => {
          navigate('/')
        }, 1000)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* Decorative floating blurred background shapes */}
      <div className="login-bg-glow" aria-hidden="true">
        <div className="glow-shape glow-shape-1"></div>
        <div className="glow-shape glow-shape-2"></div>
      </div>

      <div className="login-card-container">
        <div className="login-header">
          <div className="login-logo" aria-hidden="true">🐾</div>
          <h1 className="login-title">
            Sanos<span className="login-title-accent"> y Salvos</span>
          </h1>
          <p className="login-subtitle">Reuniendo mascotas con sus familias</p>
        </div>

        <div className="login-card">
          {/* Card Toggle Tabs */}
          <div className="login-tabs">
            <button
              type="button"
              className={`login-tab ${!isRegister ? 'login-tab--active' : ''}`}
              onClick={handleToggleMode}
              disabled={loading}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              className={`login-tab ${isRegister ? 'login-tab--active' : ''}`}
              onClick={handleToggleMode}
              disabled={loading}
            >
              Crear Cuenta
            </button>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {/* Status Messages */}
            {error && (
              <div className="alert-box alert-box--error" role="alert">
                <span className="alert-icon">⚠️</span>
                <span className="alert-message">{error}</span>
              </div>
            )}

            {success && (
              <div className="alert-box alert-box--success" role="status">
                <span className="alert-icon">✨</span>
                <span className="alert-message">{success}</span>
              </div>
            )}

            {/* Registration specific: Nombre */}
            {isRegister && (
              <div className="form-group">
                <label htmlFor="nombre-input">Nombre Completo</label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    id="nombre-input"
                    type="text"
                    placeholder="Ej. Marcelo Orellana"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email-input">Correo Electrónico</label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  id="email-input"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password-input">Contraseña</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="password-input"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* Registration specific: Rol Dropdown */}
            {isRegister && (
              <div className="form-group">
                <label htmlFor="rol-select">Tipo de Cuenta</label>
                <div className="input-wrapper">
                  <span className="input-icon">🛠️</span>
                  <select
                    id="rol-select"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    disabled={loading}
                  >
                    <option value="USER">Usuario (General)</option>
                    <option value="ADMIN">Administrador (Refugio / Clínica)</option>
                    <option value="MOD">Moderador</option>
                  </select>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              id="btn-submit-auth"
              type="submit"
              className="btn-submit-auth"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner-inline">
                  <span className="spinner-inline__dot"></span>
                  Cargando...
                </span>
              ) : isRegister ? (
                'Registrarse y Entrar'
              ) : (
                'Ingresar'
              )}
            </button>
          </form>
        </div>

        {/* Footer info/help */}
        <p className="login-footer-hint">
          {isRegister
            ? '¿Ya tienes una cuenta registrada?'
            : '¿No tienes cuenta aún en la plataforma?'}
          {' '}
          <button
            type="button"
            className="btn-toggle-link"
            onClick={handleToggleMode}
            disabled={loading}
          >
            {isRegister ? 'Inicia sesión aquí' : 'Crea una cuenta aquí'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
