import { describe, expect, it } from 'vitest'
import { aFechaLocal, validarReserva } from './reserva.js'

const hoy = new Date(2026, 10, 30, 22, 0) // lunes 30/11/2026, de noche
const valida = { nombre: 'Ana', email: 'ana@ejemplo.com', fecha: '2026-12-02', personas: '2' }
const errores = (cambios) => validarReserva({ ...valida, ...cambios }, hoy)

describe('validarReserva', () => {
  it('acepta una reserva completa', () => expect(errores({})).toEqual({}))
  it('pide un nombre real', () => expect(errores({ nombre: '   ' })).toHaveProperty('nombre'))
  it('rechaza un correo incompleto', () => expect(errores({ email: 'ana@ejemplo' })).toHaveProperty('email'))
  it('no permite reservar para hoy', () => expect(errores({ fecha: '2026-11-30' })).toHaveProperty('fecha'))
  it('no permite fechas pasadas', () => expect(errores({ fecha: '2026-11-01' })).toHaveProperty('fecha'))
  it('rechaza los lunes', () => expect(errores({ fecha: '2026-12-07' })).toHaveProperty('fecha', 'fechaLunes'))
  it.each(['0', '11', '2.5', ''])('rechaza "%s" personas', (personas) =>
    expect(errores({ personas })).toHaveProperty('personas'))
})

describe('aFechaLocal', () => {
  it('mantiene el día local aunque sea de noche', () => expect(aFechaLocal(hoy)).toBe('2026-11-30'))
})
