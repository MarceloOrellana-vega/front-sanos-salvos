import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './CrearReporte.css'

const CrearReporte = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nombre: '',
    especie: 'PERRO',
    estado: 'PERDIDA',
    latitud: '',
    longitud: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [lastSavedData, setLastSavedData] = useState(null)

  useEffect(() => {
    const usuarioId = localStorage.getItem('usuarioId')
    if (!usuarioId) {
      navigate('/login')
    }
  }, [navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const usuarioId = localStorage.getItem('usuarioId')
    if (!usuarioId) {
      navigate('/login')
      return
    }

    // Parse lat/long to numbers before logging
    const parsedData = {
      ...formData,
      latitud: Number(formData.latitud),
      longitud: Number(formData.longitud),
      usuarioId: Number(usuarioId),
    }

    console.log('Reporte Registrado:', JSON.stringify(parsedData, null, 2))
    setLastSavedData(parsedData)
    setIsSubmitted(true)

    // Reset form fields but keep success state
    setFormData({
      nombre: '',
      especie: 'PERRO',
      estado: 'PERDIDA',
      latitud: '',
      longitud: '',
    })

    // Hide success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  return (
    <div className="crear-reporte">
      <div className="crear-reporte__inner">
        {/* Cabecera */}
        <header className="crear-reporte__header">
          <h1 className="crear-reporte__title">
            Registrar <span className="crear-reporte__title-accent">Mascota</span>
          </h1>
          <p className="crear-reporte__subtitle">
            Crea un nuevo reporte de mascota perdida o encontrada en tu zona.
          </p>
        </header>

        {/* Notificación de Éxito */}
        {isSubmitted && lastSavedData && (
          <div className="success-banner" role="alert">
            <span className="success-banner__icon" aria-hidden="true">🎉</span>
            <div className="success-banner__content">
              <p className="success-banner__title">¡Reporte registrado con éxito!</p>
              <p className="success-banner__msg">
                Se guardó el reporte para <strong>{lastSavedData.nombre}</strong> ({lastSavedData.especie === 'PERRO' ? 'Perro' : 'Gato'}) como <strong>{lastSavedData.estado === 'PERDIDA' ? 'Perdida' : 'Encontrada'}</strong>.
              </p>
            </div>
            <button className="success-banner__close" onClick={() => setIsSubmitted(false)}>×</button>
          </div>
        )}

        {/* Formulario */}
        <div className="crear-reporte__body">
          <form className="reporte-form" onSubmit={handleSubmit}>
            <div className="reporte-form__glow" aria-hidden="true" />

            <div className="form-group">
              <label htmlFor="nombre" className="form-label">Nombre de la Mascota</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className="form-input"
                placeholder="Ej. Fido, Michi..."
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="especie" className="form-label">Especie</label>
                <select
                  id="especie"
                  name="especie"
                  className="form-select"
                  value={formData.especie}
                  onChange={handleChange}
                  required
                >
                  <option value="PERRO">🐶 Perro</option>
                  <option value="GATO">🐱 Gato</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="estado" className="form-label">Estado</label>
                <select
                  id="estado"
                  name="estado"
                  className="form-select"
                  value={formData.estado}
                  onChange={handleChange}
                  required
                >
                  <option value="PERDIDA">🔴 Perdida</option>
                  <option value="ENCONTRADA">🟢 Encontrada</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="latitud" className="form-label">Latitud</label>
                <input
                  type="number"
                  step="any"
                  id="latitud"
                  name="latitud"
                  className="form-input"
                  placeholder="Ej. -33.4510"
                  value={formData.latitud}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="longitud" className="form-label">Longitud</label>
                <input
                  type="number"
                  step="any"
                  id="longitud"
                  name="longitud"
                  className="form-input"
                  placeholder="Ej. -70.6710"
                  value={formData.longitud}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-submit">
              <span>💾 Guardar Reporte</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CrearReporte
