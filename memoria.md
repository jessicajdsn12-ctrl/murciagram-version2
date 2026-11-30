# Memoria del proyecto: registro y autenticación en MurciaGram

> Plantilla preparada. Sustituye lo que está entre [corchetes] por tus datos reales y revisa cada apartado con tus palabras.

## 1. Herramientas, proveedor y modelo

| Concepto | Valor |
|---|---|
| Editor | Visual Studio Code |
| Agente de programación | Cline |
| Proveedor del modelo | Google AI Studio (Gemini API) |
| Modelo | gemini-2.5-flash |
| Tipo de servicio | Gratuito |
| Backend | Firebase Authentication + Cloud Firestore (plan Spark, gratuito) |

**Dificultades de configuración:** Al intentar generar la clave de API en Google AI Studio con el correo institucional de estudiante, el acceso estaba bloqueado por el administrador de la organización. Se solucionó utilizando una cuenta personal de Gmail para obtener la API Key gratuita. Además, se optó por un modelo rápido (Flash) en Cline para evitar alcanzar rápidamente el límite de peticiones por minuto del nivel gratuito. Durante la integración con Firebase, también fue necesario publicar las reglas de seguridad (`firestore.rules`) para permitir que cada usuario guardara su perfil en Firestore. 

## 2. Proceso de desarrollo

1. **Análisis de requisitos:** el agente leyó el enunciado y propuso la estructura de carpetas.
2. **Diseño:** se creó `design.md` a partir de las variables de `style.css` de la tarea anterior (MurciaGram), añadiendo campos, estados, iconos y responsive.
3. **Planificación:** archivos HTML, CSS y JS por separado (validaciones, contraseña, Firebase).
4. **Implementación:** `registro.html`, `login.html`, `css/formularios.css` y scripts en `js/`.
5. **Firebase:** proyecto creado, Authentication por correo y contraseña, Firestore y `firestore.rules`.
6. **Revisión:** se pidió al agente que buscara errores de validación, accesibilidad y seguridad.
7. **Pruebas manuales:** ver apartado 5.

## 3. Estructura final

```
murciagram/
├── index.html · registro.html · login.html
├── design.md · firestore.rules · memoria.md · README.md
├── css/   style.css · formularios.css
├── js/    firebase-config.js · validaciones.js · password-toggle.js
│          registro.js · login.js · sesion.js
└── assets/img/   (imágenes de la tarea anterior)
```

## 4. Prompts utilizados y cambios del agente

**Prompt 1 (contexto):**
> Lee `design.md` y `css/style.css`. Resume los tokens de diseño (colores, tipografías, radios, sombras) y dime si falta algún estado de formulario antes de escribir código.

*Resultado:* detectó que faltaban colores de error y éxito; se añadieron `--error` y `--success`.

**Prompt 2 (maquetación):**
> Crea `registro.html` y `login.html` con la misma cabecera y pie que `index.html`, usando solo variables de `design.md`. HTML semántico, `label` en todos los campos y `novalidate` para validar con JS. Todavía sin Firebase.

**Prompt 3 (validaciones):**
> Crea `js/validaciones.js` con funciones puras que devuelvan el texto de error o cadena vacía: correo con expresión regular, contraseña de 8 caracteres con letras y números, coincidencia de contraseñas, edad mínima de 14 años y código postal español.

*Resultado:* validaciones reutilizables en registro y login.

**Prompt 4 (contraseña):**
> Añade un botón con icono de ojo que alterne `type="password"` y `type="text"`, con `aria-pressed` y `aria-label` dinámico.

**Prompt 5 (Firebase):**
> Conecta `registro.js` con Firebase Authentication y guarda en `usuarios/{uid}` los datos del perfil, sin guardar nunca la contraseña. Si Firestore falla, elimina la cuenta recién creada.

**Prompt 6 (accesos):**
> En el login, tras autenticar, añade un documento con `serverTimestamp()` en `usuarios/{uid}/accesos`.

**Prompt 7 (seguridad):**
> Escribe `firestore.rules` para que cada usuario solo lea y cree sus propios datos, valide los campos permitidos y niegue todo lo demás.

**Prompt 8 (revisión):**
> Revisa todo el proyecto: errores de lógica, accesibilidad (foco, `aria-*`, contraste), seguridad y mensajes de error. Propón mejoras sin aplicarlas todavía.

## 5. Pruebas realizadas

| Prueba | Resultado esperado |
|---|---|
| Enviar el registro vacío | Errores bajo cada campo, no se envía |
| Correo sin formato válido | Mensaje de formato de correo |
| Contraseñas distintas | "Las contraseñas no coinciden." |
| Registro correcto | Usuario en Authentication y documento en `usuarios` |
| Correo ya registrado | "Ya existe una cuenta con ese correo electrónico." |
| Login correcto | Redirige a `index.html`, nuevo documento en `accesos` |
| Login con contraseña errónea | "Correo o contraseña incorrectos." |
| Botón ojo | Muestra y oculta la contraseña |
| Móvil, tableta y escritorio | Formulario legible y sin desbordes |

**Capturas de pantalla:**

![Validación de errores en el formulario de registro](capturas/01-validacion-registro.png)
![Formulario de registro cumplimentado](capturas/02-registro-correcto.png)
![Formulario de login y visualización de contraseña](capturas/03-login-ojo.png)
![Sesión iniciada en la página principal](capturas/04-sesion-iniciada.png)
![Usuario registrado en Firebase Authentication](capturas/05-firebase-auth.png)
![Datos del perfil y registro de accesos en Cloud Firestore](capturas/06-firebase-firestore.png)
![Vista adaptable del formulario en dispositivo móvil](capturas/07-responsive-movil.png)

## 6. Seguridad y protección de datos

- La contraseña la gestiona solo Firebase Authentication; nunca se guarda en Firestore.
- Reglas de Firestore: cada usuario accede únicamente a sus datos.
- Validación en el navegador complementaria; la autenticación se valida en Firebase.
- Casilla de consentimiento e información RGPD/LOPDGDD en el registro.
- Dominios autorizados limitados en Authentication (localhost y GitHub Pages).
