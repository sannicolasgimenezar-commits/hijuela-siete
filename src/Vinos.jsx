import { useState } from 'react'
import { vinos } from './datos.js'
import { pesos } from './formato.js'

const filtros = ['Todos', ...new Set(vinos.map((vino) => vino.tipo))]

export default function Vinos() {
  const [filtro, setFiltro] = useState('Todos')
  // Lista derivada: no hace falta guardarla en otro estado.
  const visibles = filtro === 'Todos' ? vinos : vinos.filter((vino) => vino.tipo === filtro)

  return (
    <section id="vinos" className="seccion">
      <h2>Los vinos</h2>
      <div className="filtros" role="group" aria-label="Filtrar por tipo">
        {filtros.map((tipo) => (
          <button key={tipo} type="button" aria-pressed={filtro === tipo} onClick={() => setFiltro(tipo)}>
            {tipo}
          </button>
        ))}
      </div>
      <ul className="vinos" aria-live="polite">
        {visibles.map((vino) => (
          <li key={vino.nombre} className={`vino ${vino.tipo.toLowerCase()}`}>
            <h3>{vino.nombre}</h3>
            <p>{vino.cepa} {vino.anio}. {vino.nota}</p>
            <strong>{pesos.format(vino.precio)}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}
