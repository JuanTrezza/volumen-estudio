# VOLUMEN — Estudio de Arquitectura

Sitio de un estudio de arquitectura **ficticio**, hecho como pieza de portfolio. Las obras, las personas, los premios, los textos y los datos de contacto son inventados; el formulario de contacto no envía nada a ningún lado.

**Deploy:** https://juantrezza.github.io/volumen-estudio/

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v3
- React Router (HashRouter)
- GSAP (ScrollTrigger + SplitText) y Lenis para el movimiento, cargados de forma diferida
- Fuentes propias con `@fontsource` (Syne, DM Sans, JetBrains Mono): el sitio no hace ningún request a dominios externos
- Playwright + axe-core para los tests E2E y de accesibilidad

El diseño se generó en Google Stitch y se pasó a código con AI Studio. Los exports originales están en `design/` y no forman parte del build.

## Cómo correrlo

Requiere Node 22 o superior.

```bash
npm install
npm run dev      # http://localhost:3000/volumen-estudio/
npm run build    # genera dist/
npm run preview  # sirve dist/ en http://localhost:4173/volumen-estudio/
```

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (puerto 3000) |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run lint` | Chequeo de tipos (`tsc --noEmit`) |
| `npm run test:e2e` | Tests E2E con Playwright (construye y levanta el preview solos) |
| `npm run test:e2e:ui` | Lo mismo, con la interfaz de Playwright |
| `npm run test:all` | Tipos + build + tests E2E |
| `npm run test:report` | Abre el último reporte HTML de Playwright |

## Tests

La primera vez hay que instalar el navegador (solo Chromium):

```bash
npx playwright install chromium
npm run test:e2e
```

`playwright.config.ts` ejecuta `npm run build && npm run preview` y prueba el build de producción con la base `/volumen-estudio/`. Los tests están en `tests/e2e/`, ordenados por tema:

| Archivo | Qué prueba |
| --- | --- |
| `routes.spec.ts` | Home, Estudio y las 7 obras cargan con un `h1` y sin errores de consola; la 404; la recarga directa en `/#/estudio` y en una obra |
| `navigation.spec.ts` | Menú de escritorio y mobile (390 px), links de sección, "volver arriba", skip-link, botón Atrás |
| `preferences.spec.ts` | Idioma ES/EN y tema claro/oscuro: cambian y se mantienen al navegar |
| `contact.spec.ts` | Validación del formulario, confirmación con código de referencia y ningún request a otro origen |
| `network.spec.ts` | Ninguna página hace requests a otros dominios (fuentes e imágenes incluidas) |
| `images.spec.ts` | Ninguna imagen rota; el fallback de una imagen no queda pegado al cambiar de obra |
| `layout.spec.ts` | Sin desborde horizontal por elemento en 390, 768 y 1440 px, en todas las páginas |
| `motion.spec.ts` | `prefers-reduced-motion` (todo visible, sin chunks de GSAP/Lenis), cursor solo con puntero fino, y que ir y volver entre rutas no acumule ScrollTriggers (`?debug-motion`) |
| `lightbox.spec.ts` | Lightbox: foco atrapado, Escape, devolución del foco, scroll de fondo bloqueado |
| `a11y.spec.ts` | axe: 0 violaciones serious/critical en Home, Estudio, una obra y la 404, en tema claro/oscuro y ES/EN |

## Movimiento

Todo el movimiento vive en `src/motion/` y se activa con atributos `data-m-*` en los componentes. Se desactiva por completo con `prefers-reduced-motion`. Agregando `?debug-motion` a la URL, `window.__motion` expone el conteo de ScrollTriggers activos.

## CI/CD

`.github/workflows/deploy.yml`:

1. **test**: `npm ci`, chequeo de tipos, Chromium de Playwright, build y tests E2E. Corre en cada push a `main` y en cada pull request. Si falla, sube el reporte de Playwright como artifact.
2. **build** y **deploy**: solo en push a `main` y solo si `test` pasó (`needs: test`). Publican en GitHub Pages.
