import { visitas } from './datos.js'
import { pesos } from './formato.js'

export default function Visitas({ t, turno, alElegirTurno }) {
  function elegir(id) {
    alElegirTurno(id)
    // Baja al formulario y deja el cursor listo en el primer dato.
    document.getElementById('reserva').scrollIntoView()
    document.getElementById('nombre').focus({ preventScroll: true })
  }

  return (
    <section className="bloque">
      <ol className="experiencias">
        {visitas.map(({ id, hora, precio }) => (
          <li key={id} className={turno === id ? 'elegida' : undefined}>
            <time>{hora}</time>
            <h2>{t.visitas.lista[id].nombre}</h2>
            <p className="suave">{t.visitas.lista[id].detalle}</p>
            <p className="precio">{pesos(precio, t.locale)} <small>{t.visitas.porPersona}</small></p>
            <button type="button" className="boton borde" aria-pressed={turno === id} onClick={() => elegir(id)}>
              {t.visitas.elegir}
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}
