import Encabezado from '../Encabezado.jsx'

export default function Historia({ t }) {
  return (
    <>
      <Encabezado foto="compuerta" alt={t.fotos.compuerta} titulo={t.historia.titulo} bajada={t.historia.bajada} />
      <div className="bloque">
        <ol className="hitos">
          {t.historia.hitos.map((hito) => (
            <li key={hito.anio}>
              <time>{hito.anio}</time>
              <div>
                <h2>{hito.titulo}</h2>
                <p className="suave">{hito.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
