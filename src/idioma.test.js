import { describe, expect, it } from 'vitest'
import { elegirIdioma } from './idioma.js'

describe('elegirIdioma', () => {
  it('respeta la elección guardada', () => expect(elegirIdioma('pt', ['en-US'])).toBe('pt'))
  it('usa el idioma del navegador', () => expect(elegirIdioma(null, ['fr-FR', 'pt-BR'])).toBe('pt'))
  it('ignora un valor guardado inválido', () => expect(elegirIdioma('xx', ['en-GB'])).toBe('en'))
  it('usa español si no reconoce ninguno', () => expect(elegirIdioma(null, ['de-DE'])).toBe('es'))
})
