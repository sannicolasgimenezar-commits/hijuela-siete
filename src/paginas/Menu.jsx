import { useEffect, useRef, useState } from 'react'
import Foto from '../Foto.jsx'
import { platos, vinos } from '../datos.js'
import { pesos } from '../formato.js'

// Devuelve el índice del plato que está cruzando la mitad de la pantalla.
function usePlatoVisible() {
  const lista = useRef(null)
  const [activo, setActivo] = useState(0)

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.find((entrada) => entrada.isIntersecting)
        if (visible) setActivo(Number(visible.target.dataset.indice))
      },
      // Recorta la pantalla a una franja fina en el centro.
      { rootMargin: '-50% 0px -49% 0px' },
    )
    Array.from(lista.current.children).forEach((plato) => observador.observe(plato))
    return () => observador.disconnect()
  }, [])

  return [lista, activo]
}

export default function Menu({ t }) {
  const [lista, activo] = usePlatoVisible()

  return (
    <div className="menu">
      <div className="menu-encabezado">
        <h1>{t.menu.titulo}</h1>
        <p className="bajada">{t.menu.bajada}</p>
      </div>
      <div className="recorrido">
        {/* En pantallas grandes: una imagen fija que cambia con el scroll. */}
        <div className="visor" aria-hidden="true">
          {platos.map((plato, i) => (
            <div key={plato.id} className={i === activo ? 'foto activa' : 'foto'}>
              <Foto nombre={plato.id} alt="" sizes="50vw" />
            </div>
          ))}
          <p className="contador">{activo + 1} / {platos.length}</p>
        </div>
        <ol className="platos" ref={lista}>
          {platos.map((plato, i) => {
            const textos = t.menu.platos[plato.id]
            const vino = vinos.find((v) => v.id === plato.vino)
            return (
              <li key={plato.id} data-indice={i} className={i === activo ? 'activo' : undefined}>
                {/* En el celular, cada plato lleva su imagen arriba. */}
                <div className="foto-movil"><Foto nombre={plato.id} alt={t.fotos[plato.id]} sizes="100vw" /></div>
                <h2>{textos.nombre}</h2>
                <p className="porcion">{textos.porcion}</p>
                <h3>{t.menu.ingredientes}</h3>
                <p>{textos.ingredientes}</p>
                <h3>{t.menu.maridaje}</h3>
                <p>{vino.nombre}, {vino.cepa} {vino.anio}</p>
                <p className="plato-precio">{pesos(plato.precio, t.locale)}</p>
              </li>
            )
          })}
        </ol>
      </div>
      <p className="menu-aviso">{t.menu.alergias}</p>
    </div>
  )
}
