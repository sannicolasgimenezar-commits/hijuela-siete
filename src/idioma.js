export const idiomas = ['es', 'en', 'pt']
const CLAVE = 'hijuela-idioma'

// Primero lo que la persona eligió antes; si no, el idioma del navegador.
export function elegirIdioma(guardado, preferidos = []) {
  if (idiomas.includes(guardado)) return guardado
  const encontrado = preferidos.map((p) => p.slice(0, 2).toLowerCase()).find((p) => idiomas.includes(p))
  return encontrado ?? 'es'
}

// El almacenamiento del navegador puede estar bloqueado: la página funciona igual.
export function leerIdioma() {
  try {
    return localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

export function guardarIdioma(idioma) {
  try {
    localStorage.setItem(CLAVE, idioma)
  } catch {
    // Sin almacenamiento, la elección dura hasta cerrar la página.
  }
}
