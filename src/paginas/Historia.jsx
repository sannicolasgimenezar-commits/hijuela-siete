import Finca from '../Finca.jsx'

export default function Historia({ t }) {
  return (
    <>
      <div className="pagina">
        <h1>{t.historia.titulo}</h1>
        <p className="bajada">{t.historia.bajada}</p>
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
      <Finca />
    </>
  )
}
