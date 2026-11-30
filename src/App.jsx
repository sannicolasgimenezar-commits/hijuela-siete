import { useState } from 'react'
import Finca from './Finca.jsx'
import Vinos from './Vinos.jsx'
import Reserva from './Reserva.jsx'
import { visitas } from './datos.js'
import { pesos } from './formato.js'

export default function App() {
  const [turno, setTurno] = useState(visitas[0].id)

  return (
    <>
      <header className="portada">
        <div className="portada-texto">
          <nav aria-label="Principal">
            <a href="#vinos">Vinos</a>
            <a href="#visitas">Visitas</a>
            <a href="#reserva">Reservar</a>
          </nav>
          <h1>Hijuela Siete</h1>
          <p>Vinos de una finca chica en Mendoza, regada por turno con agua de deshielo.</p>
          <a className="boton" href="#reserva">Reservar una visita</a>
        </div>
        <Finca />
      </header>
      <main>
        <Vinos />
        <section id="visitas" className="seccion visitas">
          <h2>Un día en la finca</h2>
          <p>Abierto de martes a domingo.</p>
          <ol>
            {visitas.map((v) => (
              <li key={v.id}>
                <time>{v.hora}</time>
                <div>
                  <h3>{v.nombre}</h3>
                  <p>{v.detalle} {pesos.format(v.precio)} por persona.</p>
                  <a href="#reserva" onClick={() => setTurno(v.id)}>Elegir esta visita</a>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <Reserva turno={turno} alElegirTurno={setTurno} />
      </main>
      <footer>
        <p>Proyecto de práctica de Santiago Giménez. La bodega, los vinos y los precios son ficticios.</p>
        <p>Beber con moderación. Prohibida su venta a menores de 18 años.</p>
      </footer>
    </>
  )
}
