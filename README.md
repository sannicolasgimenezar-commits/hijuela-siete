# Hijuela Siete

Landing de práctica para una bodega **ficticia** de Mendoza. La bodega, los vinos y los precios son inventados.

**Ver el sitio:** https://sannicolasgimenezar-commits.github.io/hijuela-siete/

## Qué hace

- Catálogo de vinos con filtro por tipo.
- Visitas con selección directa hacia el formulario.
- Formulario de reserva con validación y mensajes de error accesibles. Es una demostración: no envía ni guarda datos.
- Diseño responsive y animación desactivada si el sistema pide menos movimiento.

## Tecnologías

React, Vite, CSS y Vitest.

## Cómo correrlo

```bash
npm install
npm run dev     # entorno local
npm test        # pruebas de las reglas de reserva
npm run build   # versión para publicar
```

## Decisiones

- Las reglas de la reserva están en `src/reserva.js`, sin React, para probarlas solas.
- Las fechas se comparan en hora local: `toISOString()` usa UTC y en Argentina cambia de día a las 21.
- El contenido vive en `src/datos.js`, separado de los componentes.
