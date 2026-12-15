# VOLUMEN — Estudio de Arquitectura

Sitio de un estudio de arquitectura **ficticio**, hecho como pieza de portfolio. Las obras, las personas, los premios y los datos de contacto son inventados.

**Deploy:** https://juantrezza.github.io/volumen-estudio/

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v3
- React Router (HashRouter)

El diseño se generó en Google Stitch y se pasó a código con AI Studio. Los exports originales están en `design/` y no forman parte del build.

## Cómo correrlo

Requiere Node 22 o superior.

```bash
npm install
npm run dev      # http://localhost:3000/volumen-estudio/
npm run build    # genera dist/
```

Cada push a `main` publica el sitio en GitHub Pages con GitHub Actions.
