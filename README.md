# Hijuela Siete

Landing de práctica para una bodega **ficticia** de Mendoza. La bodega, los vinos y los precios son inventados, igual que la historia y la dirección.

**Ver el sitio:** https://sannicolasgimenezar-commits.github.io/hijuela-siete/

## Qué hace

- Menú con fotos que cambian al hacer scroll (`IntersectionObserver`), ingredientes, precios y maridaje.
- Seis páginas (inicio, historia, vinos, menú, visitas y ubicación) con navegación por hash, sin librerías.
- Control de mayoría de edad al ingresar. Es una declaración de la persona, no una verificación.
- Mapa ilustrativo dibujado en SVG.
- Fotos en WebP con dos tamaños (`srcset`) y carga diferida.
- Las fotos fueron creadas con inteligencia artificial.
- Contenido en español, inglés y portugués. Recuerda el idioma elegido y, la primera vez, usa el del navegador.
- Catálogo de vinos con filtro por tipo.
- Visitas con selección directa hacia el formulario.
- Formulario de reserva con validación y mensajes de error accesibles. Es una demostración: no envía ni guarda datos.
- Diseño responsive y minimalista.

## Tecnologías

React, Vite, CSS y Vitest.

## Cómo correrlo

```bash
npm install
npm run dev     # entorno local
npm test        # pruebas de reservas, idiomas y textos
npm run build   # versión para publicar
```

## Decisiones

- Las reglas de la reserva están en `src/reserva.js`, sin React, para probarlas solas.
- Las fechas se comparan en hora local: `toISOString()` usa UTC y en Argentina cambia de día a las 21.
- Los datos viven en `src/datos.js` y los textos en `src/textos.js`; una prueba comprueba que ningún idioma quede incompleto.
