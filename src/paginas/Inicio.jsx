import Finca from '../Finca.jsx'
import { enlace } from '../rutas.js'

export default function Inicio({ t }) {
  const accesos = [
    ['vinos', t.inicio.vinos, t.inicio.verVinos],
    ['menu', t.inicio.menu, t.inicio.verMenu],
    ['historia', t.inicio.historia, t.inicio.verHistoria],
    ['ubicacion', t.inicio.ubicacion, t.inicio.verUbicacion],
  ]

  return (
    <>
      <div className="portada-texto">
        <h1>Hijuela Siete</h1>
        <div>
          <p>{t.portada.lema}</p>
          <a className="boton" href={enlace('visitas')}>{t.portada.boton}</a>
        </div>
      </div>
      <Finca />
      <div className="pagina accesos">
        {accesos.map(([ruta, texto, accion]) => (
          <section key={ruta}>
            <h2>{t.nav[ruta]}</h2>
            <p className="suave">{texto}</p>
            <a href={enlace(ruta)}>{accion}</a>
          </section>
        ))}
      </div>
    </>
  )
}
