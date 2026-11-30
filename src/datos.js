// Datos que no cambian con el idioma. Los textos de cada uno están en textos.js.
// Todo es inventado: la bodega no existe.
export const vinos = [
  { id: 'turno', nombre: 'Turno de Noche', tipo: 'tinto', cepa: 'Malbec', anio: 2023, precio: 14500 },
  { id: 'compuerta', nombre: 'Compuerta', tipo: 'tinto', cepa: 'Bonarda', anio: 2024, precio: 9800 },
  { id: 'deshielo', nombre: 'Deshielo', tipo: 'blanco', cepa: 'Chardonnay', anio: 2025, precio: 11200 },
  { id: 'alamo', nombre: 'Álamo', tipo: 'blanco', cepa: 'Torrontés', anio: 2025, precio: 9400 },
  { id: 'siesta', nombre: 'Siesta', tipo: 'rosado', cepa: 'Malbec', anio: 2025, precio: 8900 },
]

export const visitas = [
  { id: 'recorrido', hora: '11:00', precio: 12000 },
  { id: 'degustacion', hora: '15:00', precio: 22000 },
  { id: 'atardecer', hora: '18:30', precio: 26000 },
]

// "vino" es el id del vino con el que se recomienda cada plato.
export const platos = [
  { id: 'empanadas', precio: 8500, vino: 'compuerta' },
  { id: 'tabla', precio: 18000, vino: 'alamo' },
  { id: 'humita', precio: 11000, vino: 'deshielo' },
  { id: 'vacio', precio: 24000, vino: 'turno' },
  { id: 'peras', precio: 9000, vino: 'siesta' },
]
