import { useEffect, useRef, useState } from 'react'
import ControlEdad from './ControlEdad.jsx'
import Inicio from './paginas/Inicio.jsx'
import Historia from './paginas/Historia.jsx'
import Ubicacion from './paginas/Ubicacion.jsx'
import Menu from './paginas/Menu.jsx'
import Vinos from './Vinos.jsx'
import Visitas from './Visitas.jsx'
import Reserva from './Reserva.jsx'
import SelectorIdioma from './SelectorIdioma.jsx'
import Encabezado from './Encabezado.jsx'
import { visitas } from './datos.js'
import { textos } from './textos.js'
import { elegirIdioma, guardarIdioma, leerIdioma } from './idioma.js'
import { recordarConfirmacion, yaConfirmo } from './edad.js'
import { enlace, rutas, useRuta } from './rutas.js'

export default function App() {
  const ruta = useRuta()
  const [mayor, setMayor] = useState(yaConfirmo)
  const [turno, setTurno] = useState(visitas[0].id)
  const [idioma, setIdioma] = useState(() => elegirIdioma(leerIdioma(), navigator.languages))
  const [navAbierta, setNavAbierta] = useState(false)
  const principal = useRef(null)
  const rutaAnterior = useRef(ruta)
  const t = textos[idioma]

  // El idioma y la página también se reflejan fuera de React: lectores de pantalla y pestaña.
  useEffect(() => {
    document.documentElement.lang = t.locale
    document.title = ruta === 'inicio' ? t.titulo : `${t.nav[ruta]} | Hijuela Siete`
    document.querySelector('meta[name="description"]').content = t.descripcion
  }, [t, ruta])

  // El menú del celular se cierra con Escape.
  useEffect(() => {
    const cerrar = (evento) => evento.key === 'Escape' && setNavAbierta(false)
    window.addEventListener('keydown', cerrar)
    return () => window.removeEventListener('keydown', cerrar)
  }, [])

  // Al cambiar de página: volver arriba y mover el foco al contenido nuevo.
  useEffect(() => {
    if (rutaAnterior.current === ruta) return
    rutaAnterior.current = ruta
    setNavAbierta(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    principal.current?.focus({ preventScroll: true })
  }, [ruta])

  function cambiarIdioma(nuevo) {
    setIdioma(nuevo)
    guardarIdioma(nuevo)
  }

  function confirmarEdad() {
    recordarConfirmacion()
    setMayor(true)
  }

  if (!mayor) {
    return <ControlEdad t={t} idioma={idioma} alCambiarIdioma={cambiarIdioma} alConfirmar={confirmarEdad} />
  }

  const menu = rutas.map((nombre) => (
    <a key={nombre} href={enlace(nombre)} aria-current={ruta === nombre ? 'page' : undefined}>{t.nav[nombre]}</a>
  ))

  return (
    <>
      {/* Es un botón: un enlace con "#" cambiaría de página. */}
      <button type="button" className="saltar" onClick={() => principal.current.focus()}>{t.saltar}</button>
      <header className="barra">
        <a className="marca" href={enlace('inicio')}>Hijuela Siete</a>
        <nav id="navegacion" className={navAbierta ? 'abierta' : undefined} aria-label={t.nav.etiqueta} onClick={() => setNavAbierta(false)}>{menu}</nav>
        <SelectorIdioma idioma={idioma} alCambiar={cambiarIdioma} etiqueta={t.idioma} />
        <a className="boton reservar-barra" href={enlace('visitas')}>{t.reservar}</a>
        <button type="button" className="hamburguesa" aria-label={t.navegacion} aria-expanded={navAbierta} aria-controls="navegacion" onClick={() => setNavAbierta(!navAbierta)}>
          <span /><span /><span />
        </button>
      </header>
      <main ref={principal} tabIndex={-1}>
        {ruta === 'inicio' && <Inicio t={t} />}
        {ruta === 'historia' && <Historia t={t} />}
        {ruta === 'vinos' && <Vinos t={t} />}
        {ruta === 'menu' && <Menu t={t} />}
        {ruta === 'visitas' && (
          <>
            <Encabezado foto="mesa" alt={t.fotos.mesa} titulo={t.visitas.titulo} bajada={t.visitas.horario} />
            <Visitas t={t} turno={turno} alElegirTurno={setTurno} />
            <Reserva t={t} turno={turno} alElegirTurno={setTurno} />
          </>
        )}
        {ruta === 'ubicacion' && <Ubicacion t={t} />}
      </main>
      <footer>
        <div className="pie-columnas">
          <p className="marca">Hijuela Siete</p>
          <nav aria-label={t.nav.etiqueta}>{menu}</nav>
          <p>{t.ubicacion.direccion}<br />{t.ubicacion.horario}</p>
        </div>
        <p>{t.pie.ficticio}</p>
        <p>{t.pie.imagenes}</p>
        <p>{t.pie.legal}</p>
      </footer>
      {ruta !== 'visitas' && (
        <a className="boton reservar-fijo" href={enlace('visitas')}>{t.portada.boton}</a>
      )}
    </>
  )
}
