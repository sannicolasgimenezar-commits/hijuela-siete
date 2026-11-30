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

export default function Reserva({ t, turno, alElegirTurno }) {
  const [datos, setDatos] = useState(inicial)
  const [errores, setErrores] = useState({})
  // Se guardan datos y no frases: así la confirmación cambia junto con el idioma.
  const [confirmada, setConfirmada] = useState(null)

  const textos = t.reserva
  const visita = visitas.find((v) => v.id === turno)
  const cantidad = Number(datos.personas)
  const total = Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= MAXIMO_PERSONAS ? visita.precio * cantidad : 0
  const manana = new Date()
  manana.setDate(manana.getDate() + 1)
  const elegida = confirmada && visitas.find((v) => v.id === confirmada.turno)
  // Si después se elige otra visita, la confirmación anterior deja de mostrarse.
  const vigente = confirmada?.turno === turno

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
    setConfirmada({ ...datos, turno })
  }

  const campo = (id) => ({
    id,
    etiqueta: textos.campos[id],
    value: datos[id],
    onChange: cambiar,
    error: textos.errores[errores[id]],
  })

  return (
    <section id="reserva" className="reserva">
      <div className="resumen">
        <h2>{textos.titulo}</h2>
        <div aria-live="polite">
          <p className="resumen-hora">{visita.hora}</p>
          <h3>{t.visitas.lista[visita.id].nombre}</h3>
          <p>{t.visitas.lista[visita.id].detalle}</p>
          <p>{pesos(visita.precio, t.locale)} {t.visitas.porPersona}</p>
          {total > 0 && (
            <p className="total">{textos.totalEstimado} <strong>{pesos(total, t.locale)}</strong></p>
          )}
        </div>
      </div>
      <div className="reserva-formulario">
        <form onSubmit={enviar} noValidate>
          <div className="campo ancho">
            <label htmlFor="turno">{textos.campos.turno}</label>
            <select id="turno" value={turno} onChange={(e) => { alElegirTurno(e.target.value); setConfirmada(null) }}>
              {visitas.map((v) => <option key={v.id} value={v.id}>{v.hora} · {t.visitas.lista[v.id].nombre}</option>)}
            </select>
          </div>
          <Campo {...campo('nombre')} autoComplete="name" />
          <Campo {...campo('email')} type="email" autoComplete="email" />
          <Campo {...campo('fecha')} type="date" min={aFechaLocal(manana)} />
          <Campo {...campo('personas')} type="number" min="1" max={MAXIMO_PERSONAS} />
          <button type="submit" className="boton">{textos.boton}</button>
        </form>
        <div role="status">
          {vigente && (
            <p className="confirmacion">
              {textos.listo}, {confirmada.nombre.trim()}. {t.visitas.lista[elegida.id].nombre}.{' '}
              {textos.cantidad}: {confirmada.personas}. {textos.total}:{' '}
              {pesos(elegida.precio * Number(confirmada.personas), t.locale)}. {textos.demo}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
