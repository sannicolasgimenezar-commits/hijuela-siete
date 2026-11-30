import { describe, expect, it } from 'vitest'
import { enlace, rutaDesdeHash, rutas } from './rutas.js'
import { textos } from './textos.js'

describe('rutas', () => {
  it.each(rutas)('el enlace a "%s" lleva a esa página', (ruta) => expect(rutaDesdeHash(enlace(ruta))).toBe(ruta))
  it('muestra el inicio sin hash', () => expect(rutaDesdeHash('')).toBe('inicio'))
  it('muestra el inicio si la página no existe', () => expect(rutaDesdeHash('#/otra')).toBe('inicio'))
  it('cada página tiene nombre en el menú', () => expect(Object.keys(textos.es.nav)).toEqual(expect.arrayContaining(rutas)))
})
