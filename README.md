# MurciaGram 🍋

Plataforma web de inspiración visual (estilo Pinterest) para promocionar el patrimonio histórico, natural y gastronómico de los municipios de la Región de Murcia.

**Demo online:** https://jessicajdsn12-ctrl.github.io/murciagram/

## Qué incluye

- **HTML5 semántico:** `header`, `nav`, `aside`, `main`, `footer`, `article`, `figure`.
- **SEO:** viewport, description, robots `index, follow` y Open Graph básico.
- **Mobile-first:** el CSS base es el diseño móvil (< 600px).
- **Media queries con sintaxis de rangos** (sin `min-width` ni `max-width`):
  - Tableta: `(width >= 600px) and (width <= 800px)` → grid de 2 columnas.
  - Escritorio: `(width > 800px)` → CSS Grid con cabecera, aside fijo, galería Flexbox y pie.
  - `@media print` → sin menú ni botones, fondo blanco y texto legible.
- **Tarjetas** con borde, `border-radius`, `box-shadow`, hover/foco con `transform: scale()` y curva `cubic-bezier`.
- **Overlay estilo Pinterest** (oscurece la imagen, texto, icono "Me gusta" y enlace a la web oficial).
- **Efecto permanente** al pulsar "Guardar" (checkbox + `:checked` + `:has()`).
- **Imágenes** con `<picture>` (móvil 400px / escritorio 1000px) y `loading="lazy"`.

## Automatización de imágenes (ImageMagick + VSCode)

1. Instala [ImageMagick](https://imagemagick.org).
2. Pon las fotos originales (`.jpg`) en `assets/raw/` con el nombre del municipio (`lorca.jpg`, `cartagena.jpg`...).
3. En VSCode: `Ctrl+Shift+B` (o *Terminal → Ejecutar tarea → Optimizar imágenes*).
4. La tarea, definida en `.vscode/tasks.json`, recorre `assets/raw/` y genera en `assets/img/`:
   - `nombre-mobile.jpg` (400px de ancho)
   - `nombre-desktop.jpg` (1000px de ancho)

Comando equivalente a mano:

```bash
magick lorca.jpg -resize 400x lorca-mobile.jpg
```

## Preparado para la fase JavaScript

- Botón `.btn-like` con `aria-pressed` y `data-municipio`.
- Clase `.card.is-liked { order: -1 }` para que la tarjeta con "Me gusta" pase la primera (Flexbox/Grid `order`).
- El SVG del corazón se rellena con `.btn-like[aria-pressed="true"]`.

## Registro y login con Firebase

- `registro.html` y `login.html` comparten el sistema de diseño de `design.md` (`css/style.css` + `css/formularios.css`).
- Validaciones en `js/validaciones.js`; mostrar/ocultar contraseña en `js/password-toggle.js`.
- **Firebase Authentication** (correo y contraseña) y **Cloud Firestore** (`usuarios/{uid}` y `usuarios/{uid}/accesos`).
- Las contraseñas nunca se guardan en Firestore. Reglas de seguridad en `firestore.rules`.

### Puesta en marcha

1. Crea un proyecto en [Firebase](https://console.firebase.google.com), activa *Authentication → Correo/contraseña* y crea *Firestore*.
2. Registra una app web y pega su `firebaseConfig` en `js/firebase-config.js`.
3. Publica el contenido de `firestore.rules` en *Firestore → Reglas*.
4. En *Authentication → Configuración → Dominios autorizados* añade `localhost` y tu dominio de GitHub Pages.
5. Abre el proyecto con un servidor local (extensión **Live Server** de VS Code). Los módulos ES no funcionan abriendo el HTML con doble clic (`file://`).

## Estructura

```
murciagram/
├── index.html · registro.html · login.html
├── design.md · firestore.rules · memoria.md
├── css/style.css · css/formularios.css
├── js/ (firebase-config, validaciones, password-toggle, registro, login, sesion)
├── assets/
│   ├── raw/   (originales)
│   └── img/   (variantes optimizadas)
├── .vscode/tasks.json
└── README.md
```

## Despliegue

Publicado con GitHub Pages (*Settings → Pages → Branch: main / root*).
