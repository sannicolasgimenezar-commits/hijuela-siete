// Cada foto tiene dos tamaños: el navegador elige según el ancho de pantalla.
const archivos = import.meta.glob('./fotos/*.webp', { eager: true, query: '?url', import: 'default' })
const apaisadas = ['finca', 'compuerta', 'mesa']

export default function Foto({ nombre, alt, sizes = '100vw', prioridad = false, className }) {
  const [chico, grande] = apaisadas.includes(nombre) ? [900, 2000] : [600, 1200]
  const ruta = (tamano) => archivos[`./fotos/${nombre}-${tamano}.webp`]

  return (
    <img
      className={className}
      src={ruta('grande')}
      srcSet={`${ruta('chica')} ${chico}w, ${ruta('grande')} ${grande}w`}
      sizes={sizes}
      alt={alt}
      loading={prioridad ? 'eager' : 'lazy'}
      fetchPriority={prioridad ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
