# santyxswc.github.io

Portafolio personal de Santiago Caicedo, en español (`/`) y en inglés (`/en/`).

Es un sitio estático hecho a mano: sin JavaScript, sin rastreadores, con política de seguridad de contenido y fuentes servidas desde el mismo dominio.

## Cómo se construye

```bash
node build.mjs   # genera dist/ (no necesita dependencias)
```

- `src/content.mjs`: todos los textos y proyectos, en los dos idiomas.
- `src/template.mjs`: el HTML.
- `src/assets/`: estilos, imágenes y fuentes.

Cada push a `main` construye el sitio y lo publica en GitHub Pages con `.github/workflows/deploy.yml` (acciones fijadas por SHA y permisos mínimos).

## Licencia

Código bajo MIT. Textos, retrato y capturas © Santiago Caicedo. Las fuentes conservan su licencia SIL OFL.
