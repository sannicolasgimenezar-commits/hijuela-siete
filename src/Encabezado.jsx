import Foto from './Foto.jsx'

// Cabecera con foto para las páginas interiores.
export default function Encabezado({ foto, alt, titulo, bajada }) {
  return (
    <div className="cabecera">
      <Foto nombre={foto} alt={alt} prioridad />
      <div>
        <h1>{titulo}</h1>
        <p>{bajada}</p>
      </div>
    </div>
  )
}
