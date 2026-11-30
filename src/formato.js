// Siempre en pesos argentinos, escritos según el idioma elegido.
export const pesos = (valor, locale) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(valor)
