import Mapa from '../Mapa.jsx'
import { enlace } from '../rutas.js'

export default function Ubicacion({ t }) {
  const datos = ['direccion', 'horario', 'llegar']

  return (
    <div className="bloque">
      <h1>{t.ubicacion.titulo}</h1>
      <p className="bajada">{t.ubicacion.bajada}</p>
      <div className="ubicacion">
        <Mapa t={t.ubicacion} />
        <dl>
          {datos.map((dato) => (
            <div key={dato}>
              <dt>{t.ubicacion[`${dato}Titulo`]}</dt>
              <dd>{t.ubicacion[dato]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a className="boton" href={enlace('visitas')}>{t.portada.boton}</a>
    </div>
  )
}
