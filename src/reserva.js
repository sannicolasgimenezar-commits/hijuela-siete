// Reglas del formulario, separadas de React para poder probarlas solas.
export const MAXIMO_PERSONAS = 10

// Fecha local en formato AAAA-MM-DD (toISOString usaría UTC y cambiaría el día de noche).
export function aFechaLocal(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

export function validarReserva(datos, hoy = new Date()) {
  const errores = {}
  const personas = Number(datos.personas)

  if (!datos.nombre.trim()) errores.nombre = 'Escribí tu nombre.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim()))
    errores.email = 'Revisá el correo, por ejemplo nombre@dominio.com.'

  if (!datos.fecha) errores.fecha = 'Elegí una fecha.'
  else if (datos.fecha <= aFechaLocal(hoy)) errores.fecha = 'Elegí un día a partir de mañana.'
  else if (new Date(`${datos.fecha}T12:00`).getDay() === 1)
    errores.fecha = 'Los lunes está cerrado. Probá otro día.'

  if (!Number.isInteger(personas) || personas < 1 || personas > MAXIMO_PERSONAS)
    errores.personas = `Indicá entre 1 y ${MAXIMO_PERSONAS} personas.`

  return errores
}
