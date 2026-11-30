// Reglas del formulario, separadas de React para poder probarlas solas.
export const MAXIMO_PERSONAS = 10

// Fecha local en formato AAAA-MM-DD (toISOString usaría UTC y cambiaría el día de noche).
export function aFechaLocal(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

// Devuelve códigos de error; el texto de cada idioma está en textos.js.
export function validarReserva(datos, hoy = new Date()) {
  const errores = {}
  const personas = Number(datos.personas)

  if (!datos.nombre.trim()) errores.nombre = 'nombre'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim()))
    errores.email = 'email'

  if (!datos.fecha) errores.fecha = 'fechaVacia'
  else if (datos.fecha <= aFechaLocal(hoy)) errores.fecha = 'fechaPasada'
  else if (new Date(`${datos.fecha}T12:00`).getDay() === 1)
    errores.fecha = 'fechaLunes'

  if (!Number.isInteger(personas) || personas < 1 || personas > MAXIMO_PERSONAS)
    errores.personas = 'personas'

  return errores
}
