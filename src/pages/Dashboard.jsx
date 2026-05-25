/**
 * Dashboard.jsx  (src/pages/)
 * Vista principal del panel de control.
 *
 * Responsabilidad: ORQUESTAR la página.
 *   ✅ Gestión de estado (loading / data / error) con hooks de React.
 *   ✅ Llamar al servicio BFF para obtener los datos.
 *   ✅ Pasar props a los componentes hijos.
 *   ❌ NO contiene lógica de HTTP (delegada a bffService).
 *   ❌ NO contiene UI detallada de tarjetas (delegada a MascotaCard).
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MascotaCard from '../components/MascotaCard'
import { obtenerDashboardUsuario } from '../services/bffService'
import { USUARIO_ID_DEFAULT } from '../utils/constants'
import './Dashboard.css'

/* ─────────────────────────────────────────────
   Sub-componentes de estado (Skeleton / Spinner / Error)
   ───────────────────────────────────────────── */
// ... (omitted static code, we can replace just the imports and the Dashboard component beginning)

/* ─────────────────────────────────────────────
   Sub-componentes de estado (Skeleton / Spinner / Error)
   ───────────────────────────────────────────── */

/** Tarjeta esqueleto animada para el estado de carga */
const SkeletonCard = () => (
  <article className="mascota-card mascota-card--skeleton" aria-hidden="true">
    <div className="skeleton skeleton--badge"           />
    <div className="skeleton skeleton--title"           />
    <div className="skeleton skeleton--line"            />
    <div className="skeleton skeleton--line skeleton--line-short" />
    <div className="skeleton skeleton--chips"           />
  </article>
)

/** Estado de carga: spinner + grid de skeletons */
const LoadingState = () => (
  <div className="state-container" role="status" aria-live="polite" aria-label="Cargando datos del dashboard">
    <div className="spinner" aria-hidden="true">
      <div className="spinner__ring" />
      <div className="spinner__paw" aria-hidden="true">🐾</div>
    </div>
    <p className="state-title">Cargando reportes…</p>
    <p className="state-subtitle">Conectando con el servidor</p>
    <div className="skeleton-grid" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  </div>
)

/** Estado de error: mensaje + botón de reintento */
const ErrorState = ({ message, onRetry }) => (
  <div className="state-container" role="alert" aria-live="assertive">
    <div className="error-icon" aria-hidden="true">⚠️</div>
    <p className="state-title">No se pudo cargar el dashboard</p>
    <p className="state-subtitle">{message}</p>
    <button
      id="btn-retry"
      className="btn-retry"
      onClick={onRetry}
      aria-label="Reintentar conexión con el servidor"
    >
      🔄 Reintentar
    </button>
  </div>
)

/** Tarjeta de perfil del usuario (sidebar) */
const UserProfile = ({ usuario }) => {
  if (!usuario) return null

  const roleLabels = {
    ADMIN:   { label: 'Administrador', icon: '🛡️', cls: 'badge-admin'   },
    USER:    { label: 'Usuario',       icon: '👤', cls: 'badge-primary' },
    MOD:     { label: 'Moderador',     icon: '⚙️', cls: 'badge-mod'     },
    DUEÑO:   { label: 'Dueño',         icon: '👤', cls: 'badge-primary' },
    CLINICA: { label: 'Clínica Vet',   icon: '🏥', cls: 'badge-admin'   },
  }

  const role = roleLabels[usuario.rol?.toUpperCase()] ?? {
    label: usuario.rol ?? 'Usuario',
    icon: '👤',
    cls: 'badge-primary',
  }

  const initials = usuario.nombre ? usuario.nombre[0]?.toUpperCase() : '?'

  return (
    <aside className="profile-card" aria-label="Perfil de usuario">
      <div className="profile-card__glow" aria-hidden="true" />

      <div className="profile-card__avatar" aria-label={`Avatar de ${usuario.nombre}`}>
        <span>{initials}</span>
      </div>

      <div className="profile-card__info">
        <h2 className="profile-card__name">{usuario.nombre}</h2>
        <span className={`badge ${role.cls} profile-card__role`}>
          <span aria-hidden="true">{role.icon}</span>
          {role.label}
        </span>
        <p className="profile-card__email">
          <span aria-hidden="true">✉️</span>
          {usuario.email}
        </p>
      </div>

      <div className="profile-card__stats" role="list" aria-label="Estadísticas rápidas">
        <div className="profile-stat" role="listitem">
          <span className="profile-stat__value">{usuario.totalReportes ?? '—'}</span>
          <span className="profile-stat__label">Reportes</span>
        </div>
        <div className="profile-stat profile-stat--lost" role="listitem">
          <span className="profile-stat__value">{usuario.totalPerdidos ?? '—'}</span>
          <span className="profile-stat__label">Perdidos</span>
        </div>
        <div className="profile-stat profile-stat--found" role="listitem">
          <span className="profile-stat__value">{usuario.totalEncontrados ?? '—'}</span>
          <span className="profile-stat__label">Encontrados</span>
        </div>
      </div>
    </aside>
  )
}




/* ─────────────────────────────────────────────
   Dashboard — Componente principal (orquestador)
   ───────────────────────────────────────────── */

const Dashboard = () => {
  const navigate = useNavigate()
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [simulatedAction, setSimulatedAction] = useState(null)

  const handleVetAction = (actionName) => {
    setSimulatedAction(actionName)
    setTimeout(() => {
      setSimulatedAction(null)
    }, 3000)
  }

  /** Solicita los datos al servicio BFF y actualiza el estado local. */
  const cargarDashboard = async () => {
    const usuarioId = localStorage.getItem('usuarioId')
    if (!usuarioId) {
      navigate('/login')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const resultado = await obtenerDashboardUsuario(Number(usuarioId))
      setData(resultado)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const usuarioId = localStorage.getItem('usuarioId')
    if (!usuarioId) {
      navigate('/login')
    } else {
      cargarDashboard()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ── Datos derivados ── */
  const reportes            = data?.reportes ?? []
  const reportesPerdidos    = reportes.filter(r => r.estado?.toUpperCase() === 'PERDIDA')
  const reportesEncontrados = reportes.filter(r => r.estado?.toUpperCase() === 'ENCONTRADA')

  /* ── Datos del Rol (RBAC) ── */
  const userRol = data?.usuario?.rol?.toUpperCase()
  const isClinica = userRol === 'CLINICA' || userRol === 'ADMIN'

  /* ── Renderizado condicional por estado ── */
  if (loading) return <LoadingState />
  if (error)   return <ErrorState message={error} onRetry={cargarDashboard} />

  /* ── Vista principal del dashboard ── */
  return (
    <div className="dashboard">
      <div className="dashboard__inner">

        {/* Cabecera con título y chips de resumen */}
        <header className="dashboard__header">
          <div>
            <h1 className="dashboard__title">
              Dashboard de <span className="dashboard__title-accent">Reportes</span>
            </h1>
            <p className="dashboard__subtitle">
              Gestiona los reportes de mascotas perdidas y encontradas
            </p>
          </div>

          <div className="dashboard__summary-chips" role="list" aria-label="Resumen estadístico">
            <div className="summary-chip summary-chip--total" role="listitem">
              <span className="summary-chip__count">{reportes.length}</span>
              <span className="summary-chip__label">Total</span>
            </div>
            <div className="summary-chip summary-chip--lost" role="listitem">
              <span className="summary-chip__count">{reportesPerdidos.length}</span>
              <span className="summary-chip__label">Perdidos</span>
            </div>
            <div className="summary-chip summary-chip--found" role="listitem">
              <span className="summary-chip__count">{reportesEncontrados.length}</span>
              <span className="summary-chip__label">Encontrados</span>
            </div>
          </div>
        </header>

        {/* Cuerpo: sidebar de perfil + grilla de reportes */}
        <div className="dashboard__body">

          {/* Sidebar: perfil del usuario */}
          <UserProfile usuario={data?.usuario} />

          {/* Área principal: grilla de reportes o panel veterinario según el rol */}
          {isClinica ? (
            <section className="dashboard__vet-panel" aria-label="Panel de control veterinario">
              {simulatedAction && (
                <div className="alert-box alert-box--success" role="status" style={{ marginBottom: 'var(--space-4)', animation: 'alertIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                  <span className="alert-icon">⚡</span>
                  <span className="alert-message">
                    <strong>Acción simulada:</strong> {simulatedAction}
                  </span>
                </div>
              )}

              <div className="vet-actions">
                <button
                  type="button"
                  className="vet-action-card"
                  onClick={() => handleVetAction('Registrar Ingreso sin Identificación - Abriendo formulario de ingreso rápido')}
                >
                  <span className="vet-action-card__icon" aria-hidden="true">📝</span>
                  <h3 className="vet-action-card__title">Registrar Ingreso sin ID</h3>
                  <p className="vet-action-card__desc">Crea un reporte rápido de mascota encontrada en clínica</p>
                </button>

                <button
                  type="button"
                  className="vet-action-card"
                  onClick={() => handleVetAction('Ver Mapa de Extravíos de la Zona - Cargando microservicio de geolocalización')}
                >
                  <span className="vet-action-card__icon" aria-hidden="true">📍</span>
                  <h3 className="vet-action-card__title">Ver Mapa de Extravíos</h3>
                  <p className="vet-action-card__desc">Visualiza alertas geolocalizadas cercanas a la clínica</p>
                </button>

                <button
                  type="button"
                  className="vet-action-card"
                  onClick={() => handleVetAction('Escanear Microchip - Iniciando conexión con lector USB/NFC')}
                >
                  <span className="vet-action-card__icon" aria-hidden="true">🔍</span>
                  <h3 className="vet-action-card__title">Escanear Microchip</h3>
                  <p className="vet-action-card__desc">Escanea un dispositivo para identificar la mascota y su dueño</p>
                </button>
              </div>

              <div className="vet-table-container">
                <h3 className="vet-panel__section-title">🐾 Últimos Reportes Globales de la Comunidad</h3>
                <table className="vet-table">
                  <thead>
                    <tr>
                      <th>Mascota</th>
                      <th>Estado</th>
                      <th>Ubicación (Lat / Long)</th>
                      <th>Registro</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="vet-pet-info">
                          <span className="vet-pet-avatar">🐶</span>
                          <div>
                            <div className="vet-pet-name">Toby</div>
                            <div className="vet-pet-species">Perro (Golden)</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-lost">Perdida</span>
                      </td>
                      <td>-33.4510 / -70.6710</td>
                      <td className="vet-time">Hace 20 min</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="vet-pet-info">
                          <span className="vet-pet-avatar">🐱</span>
                          <div>
                            <div className="vet-pet-name">Luna</div>
                            <div className="vet-pet-species">Gato (Persa)</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-found">Encontrada</span>
                      </td>
                      <td>-33.4210 / -70.6120</td>
                      <td className="vet-time">Hace 1 hora</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="vet-pet-info">
                          <span className="vet-pet-avatar">🐶</span>
                          <div>
                            <div className="vet-pet-name">Max</div>
                            <div className="vet-pet-species">Perro (Pastor Alemán)</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-lost">Perdida</span>
                      </td>
                      <td>-33.4900 / -70.6900</td>
                      <td className="vet-time">Hace 3 horas</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          ) : (
            <section className="dashboard__reports" aria-label="Reportes de mascotas">
              {reportes.length === 0 ? (
                <div className="empty-state" role="status">
                  <span className="empty-state__icon" aria-hidden="true">🐾</span>
                  <p className="empty-state__title">Sin reportes</p>
                  <p className="empty-state__msg">Aún no hay reportes registrados para este usuario.</p>
                </div>
              ) : (
                <div
                  className="pets-grid"
                  role="list"
                  aria-label={`${reportes.length} reportes de mascotas`}
                >
                  {reportes.map((reporte, index) => (
                    <div key={reporte.id ?? index} role="listitem">
                      {/* MascotaCard recibe el reporte como prop — sin lógica interna aquí */}
                      <MascotaCard reporte={reporte} index={index} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

        </div>
      </div>
    </div>
  )
}

export default Dashboard
