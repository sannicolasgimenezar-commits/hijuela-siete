import { describe, expect, it } from 'vitest'
import { textos } from './textos.js'
import { platos, vinos, visitas } from './datos.js'
import { idiomas } from './idioma.js'

// Lista todas las claves de un objeto, por ejemplo "reserva.errores.nombre".
const claves = (objeto, prefijo = '') =>
  Object.entries(objeto).flatMap(([clave, valor]) =>
    typeof valor === 'object' ? claves(valor, `${prefijo}${clave}.`) : [`${prefijo}${clave}`])

describe.each(idiomas)('textos en %s', (idioma) => {
  const t = textos[idioma]

  it('tiene las mismas claves que el español', () => expect(claves(t)).toEqual(claves(textos.es)))
  it('no tiene textos vacíos', () =>
    expect(claves(t).filter((ruta) => !ruta.split('.').reduce((o, k) => o[k], t).trim())).toEqual([]))
  it('describe cada vino y cada visita', () => {
    vinos.forEach((vino) => expect(t.vinos.notas).toHaveProperty(vino.id))
    visitas.forEach((visita) => expect(t.visitas.lista).toHaveProperty(visita.id))
  })
  it('describe cada plato y recomienda un vino que existe', () => {
    platos.forEach((plato) => {
      expect(t.menu.platos).toHaveProperty(plato.id)
      expect(vinos.map((vino) => vino.id)).toContain(plato.vino)
    })
  })
})
