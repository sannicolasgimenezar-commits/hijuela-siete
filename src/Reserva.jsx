import { useState } from 'react'
import { visitas } from './datos.js'
import { MAXIMO_PERSONAS, aFechaLocal, validarReserva } from './reserva.js'
import { pesos } from './formato.js'

const inicial = { nombre: '', email: '', fecha: '', personas: '2' }

function Campo({ id, etiqueta, error, ...props }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <input id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p id={`${id}-error`} className="error">{error}</p>}
    </div>
  )
}

export default function Reserva({ turno, alElegirTurno }) {
  const [datos, setDatos] = useState(inicial)
  const [errores, setErrores] = useState({})
  const [confirmada, setConfirmada] = useState(null)

  const visita = visitas.find((v) => v.id === turno)
  const manana = new Date()
  manana.setDate(manana.getDate() + 1)

  function cambiar(evento) {
    const { name, value } = evento.target
    setDatos({ ...datos, [name]: value })
    setConfirmada(null)
  }

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = validarReserva(datos)
    setErrores(nuevos)
    const primero = Object.keys(nuevos)[0]
    if (primero) {
      evento.target.elements[primero].focus()
      return
    }
    setConfirmada({ ...datos, visita })
  }

  const campo = (id) => ({ id, value: datos[id], onChange: cambiar, error: errores[id] })

  return (
    <section id="reserva" className="seccion reserva">
      <h2>Reservar una visita</h2>
      <form onSubmit={enviar} noValidate>
        <div className="campo">
          <label htmlFor="turno">Visita</label>
          <select id="turno" value={turno} onChange={(e) => { alElegirTurno(e.target.value); setConfirmada(null) }}>
            {visitas.map((v) => <option key={v.id} value={v.id}>{v.hora} · {v.nombre}</option>)}
          </select>
        </div>
        <Campo {...campo('nombre')} etiqueta="Nombre" autoComplete="name" />
        <Campo {...campo('email')} etiqueta="Correo" type="email" autoComplete="email" />
        <Campo {...campo('fecha')} etiqueta="Fecha" type="date" min={aFechaLocal(manana)} />
        <Campo {...campo('personas')} etiqueta="Personas" type="number" min="1" max={MAXIMO_PERSONAS} />
        <button type="submit" className="boton">Confirmar reserva</button>
      </form>
      <div role="status">
        {confirmada && (
          <p className="confirmacion">
            Listo, {confirmada.nombre.trim()}. {confirmada.visita.nombre} para {confirmada.personas},
            total {pesos.format(confirmada.visita.precio * Number(confirmada.personas))}.
            Es una demostración: no se envió ni se guardó ningún dato.
          </p>
        )}
      </div>
    </section>
  )
}
