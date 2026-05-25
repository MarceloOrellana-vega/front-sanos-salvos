/**
 * MascotaCard.jsx
 * Componente reutilizable que representa una tarjeta individual de reporte de mascota.
 *
 * Props:
 *   @prop {object} reporte - Objeto con los datos del reporte de mascota.
 *   @prop {number} index   - Posición en la lista; controla el delay de animación.
 */

import './MascotaCard.css'

/** Mapa de emoji por especie para identificación visual rápida. */
const SPECIES_EMOJI = {
  PERRO:   '🐶',
  GATO:    '🐱',
  AVE:     '🐦',
  CONEJO:  '🐰',
  HAMSTER: '🐹',
  PEZ:     '🐠',
  REPTIL:  '🦎',
}

/**
 * Formatea un número de coordenada a 5 decimales, o retorna 'N/A'.
 * @param {number|null|undefined} value
 * @returns {string}
 */
const formatCoord = (value) =>
  value != null ? Number(value).toFixed(5) : 'N/A'

/**
 * Formatea una fecha ISO al formato local español.
 * @param {string} isoDate
 * @returns {string}
 */
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('es-ES', {
    day: '2-digit', month: 'short', year: 'numeric',
  })

/* ── Component ── */

const MascotaCard = ({ reporte, index }) => {
  const isLost  = reporte.estado?.toUpperCase() === 'PERDIDA'
  const isFound = reporte.estado?.toUpperCase() === 'ENCONTRADA'

  const emoji = SPECIES_EMOJI[reporte.especie?.toUpperCase()] ?? '🐾'

  return (
    <article
      className={[
        'mascota-card',
        isLost  ? 'mascota-card--lost'  : '',
        isFound ? 'mascota-card--found' : '',
      ].join(' ').trim()}
      style={{ animationDelay: `${index * 0.07}s` }}
      aria-label={`Reporte: ${reporte.nombre ?? 'Mascota'}, estado ${reporte.estado}`}
    >
      {/* Colored top strip */}
      <div className="mascota-card__strip" aria-hidden="true" />

      {/* Header: emoji + status badge */}
      <div className="mascota-card__header">
        <div className="mascota-card__emoji" aria-hidden="true">{emoji}</div>
        <span
          className={`badge ${
            isLost ? 'badge-lost' : isFound ? 'badge-found' : 'badge-primary'
          }`}
        >
          {isLost  && <span aria-hidden="true">🔴</span>}
          {isFound && <span aria-hidden="true">🟢</span>}
          {reporte.estado ?? 'Desconocido'}
        </span>
      </div>

      {/* Pet name & species */}
      <h3 className="mascota-card__name">{reporte.nombre ?? 'Sin nombre'}</h3>
      <p  className="mascota-card__species">{reporte.especie ?? 'Especie desconocida'}</p>

      {/* GPS coordinates chip */}
      <div className="mascota-card__location" aria-label="Coordenadas GPS">
        <span className="location-chip">
          <span aria-hidden="true">📍</span>
          <span>
            {formatCoord(reporte.latitud)}, {formatCoord(reporte.longitud)}
          </span>
        </span>
      </div>

      {/* Report date */}
      {reporte.fechaReporte && (
        <time
          className="mascota-card__date"
          dateTime={reporte.fechaReporte}
          aria-label={`Reportado el ${formatDate(reporte.fechaReporte)}`}
        >
          <span aria-hidden="true">📅</span>
          {formatDate(reporte.fechaReporte)}
        </time>
      )}
    </article>
  )
}

export default MascotaCard
