// La respuesta se recuerda solo mientras la pestaña siga abierta.
// Es una declaración de la persona: no comprueba su edad.
const CLAVE = 'hijuela-mayor'

export function yaConfirmo() {
  try {
    return sessionStorage.getItem(CLAVE) === 'si'
  } catch {
    return false
  }
}

export function recordarConfirmacion() {
  try {
    sessionStorage.setItem(CLAVE, 'si')
  } catch {
    // Sin almacenamiento, se vuelve a preguntar al recargar.
  }
}
