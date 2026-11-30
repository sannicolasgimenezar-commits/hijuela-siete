import { useEffect, useState } from 'react'

export const rutas = ['inicio', 'historia', 'vinos', 'menu', 'visitas', 'ubicacion']

// "#/vinos" muestra la página de vinos. Funciona en GitHub Pages sin configurar el servidor.
export function rutaDesdeHash(hash) {
  const nombre = hash.replace(/^#\/?/, '')
  return rutas.includes(nombre) ? nombre : 'inicio'
}

export const enlace = (ruta) => (ruta === 'inicio' ? '#/' : `#/${ruta}`)

export function useRuta() {
  const [ruta, setRuta] = useState(() => rutaDesdeHash(window.location.hash))

  useEffect(() => {
    const actualizar = () => setRuta(rutaDesdeHash(window.location.hash))
    window.addEventListener('hashchange', actualizar)
    return () => window.removeEventListener('hashchange', actualizar)
  }, [])

  return ruta
}
