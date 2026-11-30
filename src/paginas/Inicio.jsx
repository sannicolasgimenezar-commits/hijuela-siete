import Foto from '../Foto.jsx'
import { platos, vinos, visitas } from '../datos.js'
import { pesos } from '../formato.js'
import { enlace } from '../rutas.js'

// Un vino de cada tipo y tres platos como adelanto.
const destacados = ['turno', 'deshielo', 'siesta'].map((id) => vinos.find((v) => v.id === id))
const adelanto = ['empanadas', 'vacio', 'peras'].map((id) => platos.find((p) => p.id === id))
const precioMinimo = Math.min(...visitas.map((v) => v.precio))

export default function Inicio({ t }) {
  return (
    <>
      <section className="heroe">
        <Foto nombre="finca" alt={t.fotos.finca} prioridad />
        <div className="heroe-texto">
          <h1>Hijuela Siete</h1>
          <p>{t.portada.lema}</p>
          <div className="acciones">
            <a className="boton" href={enlace('visitas')}>{t.portada.boton}</a>
            <a className="boton claro" href={enlace('vinos')}>{t.portada.verVinos}</a>
          </div>
        </div>
      </section>
      <ul className="datos">
        <li>{t.ubicacion.bajada}</li>
        <li>{t.visitas.horario}</li>
        <li>{t.inicio.desde} {pesos(precioMinimo, t.locale)}</li>
      </ul>

      <section className="bloque">
        <div className="encabezado">
          <div>
            <h2>{t.inicio.vinosTitulo}</h2>
            <p className="suave">{t.inicio.vinos}</p>
          </div>
          <a className="mas" href={enlace('vinos')}>{t.inicio.verVinos}</a>
        </div>
        <ul className="tarjetas">
          {destacados.map((vino) => (
            <li key={vino.id}>
              <a href={enlace('vinos')} className="tarjeta">
                <div className="marco"><Foto nombre={vino.tipo} alt="" sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <h3>{vino.nombre}</h3>
                <p className="suave">{vino.cepa} {vino.anio}</p>
                <p className="precio">{pesos(vino.precio, t.locale)}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mitades oscuro">
        <Foto nombre="mesa" alt={t.fotos.mesa} sizes="(max-width: 760px) 100vw, 55vw" />
        <div>
          <h2>{t.inicio.experienciaTitulo}</h2>
          <p>{t.inicio.experiencia}</p>
          <a className="boton claro" href={enlace('visitas')}>{t.portada.boton}</a>
        </div>
      </section>

      <section className="bloque">
        <div className="encabezado">
          <div>
            <h2>{t.inicio.menuTitulo}</h2>
            <p className="suave">{t.inicio.menu}</p>
          </div>
          <a className="mas" href={enlace('menu')}>{t.inicio.verMenu}</a>
        </div>
        <ul className="tarjetas">
          {adelanto.map((plato) => (
            <li key={plato.id}>
              <a href={enlace('menu')} className="tarjeta">
                <div className="marco"><Foto nombre={plato.id} alt={t.fotos[plato.id]} sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <h3>{t.menu.platos[plato.id].nombre}</h3>
                <p className="precio">{pesos(plato.precio, t.locale)}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mitades invertido">
        <Foto nombre="compuerta" alt={t.fotos.compuerta} sizes="(max-width: 760px) 100vw, 55vw" />
        <div>
          <h2>{t.inicio.historiaTitulo}</h2>
          <p>{t.inicio.historia}</p>
          <p className="enlaces">
            <a className="mas" href={enlace('historia')}>{t.inicio.verHistoria}</a>
            <a className="mas" href={enlace('ubicacion')}>{t.inicio.ubicacion}</a>
          </p>
        </div>
      </section>

      <section className="cierre">
        <h2>{t.inicio.cierreTitulo}</h2>
        <p>{t.inicio.cierre}</p>
        <a className="boton claro" href={enlace('visitas')}>{t.portada.boton}</a>
      </section>
    </>
  )
}
