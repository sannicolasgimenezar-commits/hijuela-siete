import { visitas } from './datos.js'
import { pesos } from './formato.js'

export default function Visitas({ t, alElegirTurno }) {
  function elegir(id) {
    alElegirTurno(id)
    // Baja al formulario y deja el cursor listo en el primer dato.
    document.getElementById('reserva').scrollIntoView()
    document.getElementById('nombre').focus({ preventScroll: true })
  }

  return (
    <section id="visitas" className="visitas">
      <div className="encabezado">
        <h1>{t.visitas.titulo}</h1>
        <p className="suave">{t.visitas.horario}</p>
      </div>
      <ol>
        {visitas.map(({ id, hora, precio }) => (
          <li key={id}>
            <time>{hora}</time>
            <div>
              <h2>{t.visitas.lista[id].nombre}</h2>
              <p className="suave">{t.visitas.lista[id].detalle}</p>
              <p>{pesos(precio, t.locale)} {t.visitas.porPersona}</p>
              <button type="button" className="enlace" onClick={() => elegir(id)}>{t.visitas.elegir}</button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
