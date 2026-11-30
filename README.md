# rodbarrera.github.io

Portafolio profesional de **Jorge Barrera Espinoza**, Ingeniero y Licenciado en Ciberseguridad.
Sitio publicado en https://rodbarrera.github.io

## Características

- Sitio estático en HTML, CSS y JavaScript, sin dependencias ni proceso de compilación.
- Fuentes IBM Plex alojadas en el propio sitio: no se cargan recursos de terceros.
- Content Security Policy restrictiva (`default-src 'none'`), sin scripts ni estilos en línea.
- `/.well-known/security.txt` para divulgación responsable de vulnerabilidades (RFC 9116).
- Correo protegido contra recolección automática.
- Formulario de contacto con captcha de Cloudflare Turnstile; los mensajes se procesan en un servidor propio (no en un servicio de terceros) y la CSP solo permite enviarlos a ese destino.
- Accesible (navegación por teclado, `prefers-reduced-motion`), adaptable a móviles y con estilos de impresión.
- Metadatos Open Graph y datos estructurados (schema.org/Person).

## Estructura

```
index.html                  contenido
styles.css                  estilos
script.js                   menú móvil, sección activa, correo
assets/
  CV_Jorge_Barrera_Espinoza.pdf currículum descargable
  fonts/                    IBM Plex Sans y Plex Sans Condensed (woff2)
  favicon.svg, favicon-32.png, apple-touch-icon.png
  og-image.png              imagen al compartir el enlace
.well-known/security.txt    contacto de seguridad (renovar el campo Expires cada año)
.nojekyll                   permite publicar la carpeta .well-known en GitHub Pages
```

## Licencia

© Jorge Barrera Espinoza. Todos los derechos reservados.
