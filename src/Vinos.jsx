import { useState } from 'react'
import { vinos } from './datos.js'
import { pesos } from './formato.js'
import Foto from './Foto.jsx'
import { enlace } from './rutas.js'

const filtros = ['todos', ...new Set(vinos.map((vino) => vino.tipo))]

export default function Vinos({ t }) {
  const [filtro, setFiltro] = useState('todos')
  // Lista derivada: no hace falta guardarla en otro estado.
  const visibles = filtro === 'todos' ? vinos : vinos.filter((vino) => vino.tipo === filtro)

  return (
    <section id="vinos" className="bloque">
      <div className="encabezado">
        <h1>{t.vinos.titulo}</h1>
        <div className="filtros" role="group" aria-label={t.vinos.filtro}>
          {filtros.map((tipo) => (
            <button key={tipo} type="button" aria-pressed={filtro === tipo} onClick={() => setFiltro(tipo)}>
              {t.vinos.tipos[tipo]}
            </button>
          ))}
        </div>
      </div>
      <ul className="tarjetas" aria-live="polite">
        {visibles.map((vino) => (
          <li key={vino.id} className="tarjeta">
            <div className="marco"><Foto nombre={vino.tipo} alt={t.fotos[vino.tipo]} sizes="(max-width: 760px) 100vw, 33vw" /></div>
            <h2>{vino.nombre}</h2>
            <p className="cepa">{vino.cepa} {vino.anio}</p>
            <p className="suave">{t.vinos.notas[vino.id]}</p>
            <p className="precio">{pesos(vino.precio, t.locale)}</p>
            <a className="mas" href={enlace('visitas')}>{t.vinos.probar}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
