import { useEffect, useRef, useState } from 'react'
import SelectorIdioma from './SelectorIdioma.jsx'
import Foto from './Foto.jsx'

// Mientras no se confirme, App no dibuja el resto del sitio.
export default function ControlEdad({ t, idioma, alCambiarIdioma, alConfirmar }) {
  const [rechazado, setRechazado] = useState(false)
  const titulo = useRef(null)

  // Lleva el foco a la pregunta o a la respuesta para quien usa teclado o lector de pantalla.
  useEffect(() => titulo.current.focus(), [rechazado])

  return (
    <main className="edad">
      <Foto nombre="finca" alt="" prioridad className="edad-fondo" />
      <SelectorIdioma idioma={idioma} alCambiar={alCambiarIdioma} etiqueta={t.idioma} />
      <div className="edad-caja">
        <p className="marca">Hijuela Siete</p>
        <h1 ref={titulo} tabIndex={-1}>{rechazado ? t.edad.rechazo : t.edad.pregunta}</h1>
        {rechazado ? (
          <button type="button" className="enlace" onClick={() => setRechazado(false)}>{t.edad.volver}</button>
        ) : (
          <>
            <p>{t.edad.aviso}</p>
            <div className="edad-botones">
              <button type="button" className="boton" onClick={alConfirmar}>{t.edad.si}</button>
              <button type="button" className="boton secundario" onClick={() => setRechazado(true)}>{t.edad.no}</button>
            </div>
          </>
        )}
      </div>
      <p className="edad-legal">{t.pie.legal}<br />{t.pie.ficticio} {t.pie.imagenes}</p>
    </main>
  )
}
