# Portafolio · Oscar Pablo Morales Zuñiga

Portafolio, CV y tarjeta de presentación digital. Sitio **estático** (HTML + CSS + JavaScript, sin frameworks ni paso de compilación) y **PWA** instalable que funciona sin conexión.

- GitHub Pages: <https://oscarpab.github.io/>
- Vercel: <https://oscar-pab-github-io.vercel.app/>

## Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html` | Todo el contenido (CV completo, proyectos, publicaciones, contacto, tarjeta) |
| `css/styles.css` | Estilos |
| `js/app.js` | Navegación, compartir, vCard, QR, instalación PWA |
| `js/space.js` | Fondo animado del sistema solar (canvas 2D, sin WebGL) |
| `js/qr.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) |
| `sw.js`, `manifest.webmanifest` | PWA |
| `robots.txt`, `sitemap.xml` | Para buscadores. Actualiza `lastmod` cuando cambie el contenido |
| `cv/` | CV en PDF (español e inglés) |
| `vercel.json` | Configuración de Vercel (sin build, sirve la raíz) |

## Editar y probar

No hay nada que instalar. Para verlo en local:

```
python -m http.server 8000
```

Abre <http://localhost:8000>. Si cambias archivos del "shell" de la PWA (`css`, `js`, `index.html`), sube `VERSION` en `sw.js` para que los visitantes reciban la versión nueva.

## Publicación

- **Vercel** publica la rama `main` automáticamente.
- **GitHub Pages** sirve la rama `gh-pages`. Para no mantener dos ramas, en *Settings → Pages* se puede cambiar el origen a `main` y carpeta `/ (root)`.

Las carpetas `Abrazo/`, `carta/` y `san-valentin/` son páginas independientes y se conservan tal cual.
