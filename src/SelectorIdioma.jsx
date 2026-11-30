import { idiomas } from './idioma.js'

const nombres = { es: 'Español', en: 'English', pt: 'Português' }

export default function SelectorIdioma({ idioma, alCambiar, etiqueta }) {
  return (
    <div className="idiomas" role="group" aria-label={etiqueta}>
      {idiomas.map((codigo) => (
        <button key={codigo} type="button" lang={codigo} title={nombres[codigo]} aria-label={nombres[codigo]}
          aria-pressed={idioma === codigo} onClick={() => alCambiar(codigo)}>
          {codigo.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
