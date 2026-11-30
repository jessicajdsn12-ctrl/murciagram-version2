# MurciaGram — Sistema de diseño (design.md)

> Referencia visual para los agentes de IA (Cline) y para el desarrollo de las páginas `index.html`, `registro.html` y `login.html`.
> Todas las páginas deben usar los **mismos tokens** definidos aquí (ver `css/style.css`). No inventar colores, fuentes ni medidas fuera de este documento.

**Identidad:** web de inspiración visual de la Región de Murcia. Fondo claro y limpio, cabecera azul Mar Menor, acento limón murciano y pimentón para acciones y errores. Tarjetas redondeadas con sombra suave y microinteracciones con efecto "rebote".

**Enfoque:** mobile-first. El CSS base es el diseño móvil (< 600px).

---

## 1. Colores

### Paleta principal

| Nombre | Valor | Token | Uso |
|---|---|---|---|
| Azul Mar Menor | `#0f3d4a` | `--sea` | Cabecera, pie, texto de botones sobre limón, bordes de foco |
| Azul suave | `#1b5a6b` | `--sea-soft` | Anillo de foco con teclado, hover secundario |
| Limón murciano | `#f4c430` | `--lemon` | Botón principal, título de la marca, subrayados activos |
| Pimentón | `#d8483b` | `--paprika` | Estado "guardado/me gusta", acentos de alerta |

### Paleta secundaria / neutros

| Nombre | Valor | Token | Uso |
|---|---|---|---|
| Papel | `#f3f7f6` | `--paper` | Fondo de página |
| Tinta | `#14262b` | `--ink` | Texto principal |
| Niebla | `#dce7e6` | `--mist` | Bordes de tarjetas y campos, chips, fondos deshabilitados |
| Blanco | `#ffffff` | `--white` | Superficie de tarjetas y campos |

### Colores de estado (nuevos para formularios)

| Nombre | Valor | Token | Uso |
|---|---|---|---|
| Error | `#b3261e` | `--error` | Texto y borde de error (contraste AA sobre blanco) |
| Error suave | `#fbeae8` | `--error-bg` | Fondo del aviso de error |
| Éxito | `#1f7a4d` | `--success` | Mensajes de registro/acceso correcto |
| Éxito suave | `#e4f4ec` | `--success-bg` | Fondo del aviso de éxito |

Reglas: nunca usar blanco puro como fondo de página ni grises fríos. El limón siempre lleva texto `--sea` encima (nunca texto blanco).

---

## 2. Tipografía

| Rol | Familia | Pesos | Token |
|---|---|---|---|
| Títulos y marca | "Bricolage Grotesque", sans-serif | 700, 800 | `--font-display` |
| Texto, formularios, navegación | "DM Sans", system-ui, sans-serif | 400, 500, 700 | `--font-body` |

Carga desde Google Fonts (ya usada en `index.html`):
`family=Bricolage+Grotesque:wght@700;800&family=DM+Sans:wght@400;500;700`

### Jerarquía

| Elemento | Familia | Tamaño | Peso | Interlineado |
|---|---|---|---|---|
| `h1` marca / título de página | Display | 2.2rem (móvil) · 2.6rem (escritorio) | 800 | 1.1 |
| `h2` título de tarjeta o formulario | Display | 1.35rem – 1.75rem | 700 | 1.2 |
| Etiqueta de campo (`label`) | Body | 0.95rem | 500 | 1.4 |
| Texto base | Body | 1rem | 400 | 1.5 |
| Texto de ayuda / error | Body | 0.85rem | 400 | 1.4 |
| Botón | Body | 1rem | 700 | 1 |

---

## 3. Espaciado y tamaños

Unidad base: `0.25rem` (4px). Escala usada: `0.25 · 0.5 · 0.75 · 1 · 1.25 · 1.5 · 2 · 2.5rem`.

- Padding de página (móvil): `1rem`. Tableta: `1.5rem`. Escritorio: `1.5rem 2rem`.
- Separación entre campos de un formulario: `1.25rem`.
- Separación etiqueta–campo: `0.35rem`.
- Padding interno de campo: `0.75rem 1rem` (altura mínima 48px).
- Padding de la tarjeta de formulario: `1.5rem` (móvil) · `2rem` (≥ 600px).
- Ancho máximo del formulario de login: `440px`. Registro: `640px`. Siempre centrados.
- Objetivo táctil mínimo: 44 × 44px.

---

## 4. Bordes, radios y sombras

| Elemento | Radio | Borde |
|---|---|---|
| Tarjeta / contenedor de formulario | `--radius: 18px` | `1px solid var(--mist)` |
| Campos de formulario | `12px` | `1.5px solid var(--mist)` |
| Botones y chips | `999px` (píldora) | ninguno |
| Botones circulares de icono | `50%` | ninguno |

| Sombra | Valor | Token |
|---|---|---|
| Reposo | `0 8px 24px rgba(15, 61, 74, 0.14)` | `--shadow` |
| Elevada (hover) | `0 18px 40px rgba(15, 61, 74, 0.28)` | `--shadow-hover` |

Curva de animación: `--bounce: cubic-bezier(0.34, 1.56, 0.64, 1)`. Duraciones: 0.3s (botones), 0.45s (tarjetas).

---

## 5. Componentes

### 5.1 Contenedor de formulario (tarjeta)
Fondo `--white`, borde `--mist`, radio `--radius`, sombra `--shadow`, centrado horizontalmente. Encabezado con `h2` en `--sea` y una línea de texto de apoyo en `--ink` al 70%. No escala en hover (es un formulario, no una galería).

### 5.2 Campo de formulario
- Estructura: `label` arriba, campo debajo, texto de ayuda/error bajo el campo.
- Fondo `--white`, texto `--ink`, borde `1.5px --mist`, radio `12px`.
- `placeholder`: color `--ink` al 50%, nunca sustituye a la etiqueta.
- **Icono dentro del campo:** a la izquierda (sobre, candado, usuario, casa), 20px, trazo `--sea`, con `padding-left: 2.75rem` en el campo. A la derecha, solo en contraseñas, el botón de mostrar/ocultar.
- Los campos obligatorios llevan `*` en la etiqueta y el atributo `required`.

### 5.3 Botón principal
Píldora, fondo `--lemon`, texto `--sea`, peso 700, padding `0.75rem 1.5rem`, ancho completo en móvil.

### 5.4 Botón secundario / enlace
Enlace con subrayado de 2px en `--lemon` al hover, color `--sea`. Usado para "¿Ya tienes cuenta? Inicia sesión" y viceversa.

### 5.5 Botón mostrar / ocultar contraseña
Botón circular 44px, transparente, icono ojo / ojo tachado, `aria-label` dinámico ("Mostrar contraseña" / "Ocultar contraseña") y `aria-pressed`.

### 5.6 Mensajes de validación
Texto de 0.85rem bajo el campo, color `--error`, con icono de alerta de 16px. Aviso general del formulario: caja con `--error-bg` o `--success-bg`, borde izquierdo de 4px del color de estado, `role="alert"`.

### 5.7 Casilla de privacidad (RGPD)
Checkbox obligatorio con texto "He leído y acepto la política de privacidad" y enlace a un bloque informativo con responsable, finalidad, base legal, derechos (acceso, rectificación, supresión...) y plazo de conservación.

### 5.8 Cabecera, aside y pie
Se reutilizan los de `index.html`. La cabecera incluye, **arriba a la derecha**, un icono de usuario (círculo de 44px, fondo `--white`, icono `--sea`) que enlaza a `login.html`. Tras iniciar sesión se muestra el correo o "Cerrar sesión".

---

## 6. Estados de los elementos

| Estado | Campo de formulario | Botón principal |
|---|---|---|
| **Normal** | Borde `--mist`, fondo `--white` | Fondo `--lemon`, texto `--sea` |
| **Hover** | Borde `--sea-soft` | `transform: scale(1.06)` con `--bounce` |
| **Foco** (`:focus-visible`) | Borde `--sea` + anillo `0 0 0 3px` `--lemon` (sin quitar nunca el outline sin sustituirlo) | Outline `3px --sea-soft`, offset `3px` |
| **Activo** (`:active`) | — | `transform: scale(0.98)` |
| **Error** (`aria-invalid="true"`) | Borde `--error`, fondo `--error-bg`, mensaje visible bajo el campo | — |
| **Correcto** (opcional) | Borde `--success` | — |
| **Deshabilitado** (`:disabled`) | Fondo `--mist`, texto `--ink` al 50%, `cursor: not-allowed` | Fondo `--mist`, texto `--ink` al 50%, sin transform. Se usa mientras se envía a Firebase |

Con `prefers-reduced-motion: reduce` se eliminan las transiciones y transformaciones.

---

## 7. Adaptación a pantallas (responsive)

Mobile-first con sintaxis de rangos (igual que `style.css`):

| Rango | Comportamiento |
|---|---|
| **< 600px** (base) | Una columna. Campos y botón a ancho completo. Cabecera apilada. |
| **600px – 800px** | Tarjeta de formulario centrada. En registro, campos cortos en **2 columnas** (Nombre/Apellidos, Contraseña/Repetir). |
| **> 800px** | Misma cuadrícula de 260px + contenido que el index; el formulario se centra en `main` con su ancho máximo. |
| `@media print` | No aplica a formularios (se ocultan). |

Los campos nunca desbordan: `max-width: 100%`, y los textos largos hacen salto de línea.

---

## 8. Iconos y elementos gráficos

- Estilo: **SVG en línea**, `viewBox="0 0 24 24"`, sin relleno (`fill: none`), `stroke: currentColor`, `stroke-width: 2`, `stroke-linecap: round`, `stroke-linejoin: round`. Es el mismo estilo que los iconos del corazón y la flecha del index.
- Tamaños: 20px dentro de campos, 22px en botones circulares, 16px en mensajes.
- Iconos necesarios: usuario, sobre (correo), candado (contraseña), ojo, ojo tachado, calendario, casa (dirección), alerta, comprobación.
- Decorativos con `aria-hidden="true"`; los botones solo-icono llevan `aria-label`.
- Imágenes: se mantienen las de `assets/img/`. En las páginas de acceso se puede usar una foto de la región (formato `-desktop.jpg`) como panel lateral en pantallas > 800px, con `object-fit: cover` y sin texto encima.
- Favicon: el limón 🍋 ya usado.

---

## 9. Accesibilidad

- Cada campo con `label` enlazado (`for`/`id`), `autocomplete` adecuado (`email`, `current-password`, `new-password`, `given-name`, `family-name`, `street-address`, `bday`).
- Mensajes de error asociados con `aria-describedby` y anunciados con `aria-live="polite"`.
- Contraste mínimo AA en todos los textos.
- Navegable por teclado, con foco siempre visible.

---

## 10. Do's y Don'ts

**Do**
- Usar siempre las variables CSS (`var(--sea)`, etc.), nunca valores sueltos.
- Reutilizar la cabecera y el pie del index en todas las páginas.
- Mantener tarjetas redondeadas (18px) y botones en píldora.
- Mostrar el error junto al campo y en lenguaje comprensible ("Introduce un correo con formato nombre@dominio.es").

**Don't**
- No usar fondos blancos de página ni grises fríos.
- No usar texto blanco sobre limón.
- No quitar el outline de foco sin reemplazarlo.
- No mostrar la contraseña por defecto ni guardarla en Firestore.
- No añadir librerías de CSS (Bootstrap, Tailwind): solo CSS propio.

---

## 11. Variables CSS de referencia

```css
:root {
  /* Colores */
  --sea: #0f3d4a;
  --sea-soft: #1b5a6b;
  --lemon: #f4c430;
  --paprika: #d8483b;
  --paper: #f3f7f6;
  --ink: #14262b;
  --mist: #dce7e6;
  --white: #ffffff;

  /* Estados */
  --error: #b3261e;
  --error-bg: #fbeae8;
  --success: #1f7a4d;
  --success-bg: #e4f4ec;

  /* Tipografía */
  --font-display: "Bricolage Grotesque", sans-serif;
  --font-body: "DM Sans", system-ui, sans-serif;

  /* Formas y efectos */
  --radius: 18px;
  --radius-field: 12px;
  --shadow: 0 8px 24px rgba(15, 61, 74, 0.14);
  --shadow-hover: 0 18px 40px rgba(15, 61, 74, 0.28);
  --bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```
