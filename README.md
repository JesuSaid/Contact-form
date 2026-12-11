# Contact form · Frontend Mentor

[English version](./README-en.md)

Formulario de contacto responsive desarrollado como reto de nivel Junior de [Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). El proyecto reúne HTML semántico, un sistema visual con CSS y validación con JavaScript, con especial atención al teclado, los estados de los controles y los anuncios accesibles.

El envío es una **simulación en el navegador**: no existe un backend, no se envían correos y no se almacenan los datos del formulario.

- [Ver sitio en GitHub Pages](https://jesusaid.github.io/Contact-form/)
- [Repositorio en GitHub](https://github.com/JesuSaid/Contact-form)

![Formulario de contacto en escritorio, con los nombres y las opciones de consulta distribuidos en dos columnas.](./assets/images/screenshot-desktop.png)

## Contenido

- [Funcionalidades](#funcionalidades)
- [Capturas](#capturas)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Decisiones de implementación](#decisiones-de-implementación)
- [Aprendizajes](#aprendizajes)
- [Pruebas y alcance](#pruebas-y-alcance)
- [Ejecución local](#ejecución-local)
- [Estructura](#estructura)
- [Trabajo futuro](#trabajo-futuro)
- [Referencias](#referencias)
- [Autoría y colaboración con IA](#autoría-y-colaboración-con-ia)

## Funcionalidades

- Campos obligatorios de nombre, apellido, correo, tipo de consulta, mensaje y consentimiento.
- Validación de campos vacíos y de texto compuesto únicamente por espacios en nombres y mensaje.
- Mensajes distintos para correo vacío y formato de correo incorrecto, usando la validación nativa de `type="email"`.
- Presentación de todos los errores del intento de envío y actualización al corregir los controles después del primer intento.
- Conservación de los datos durante los errores y después del envío válido.
- Radios de selección exclusiva y casilla de consentimiento con etiquetas activables.
- Estados de hover, foco, selección y error; mensajes asociados mediante `aria-describedby` y estado mediante `aria-invalid`.
- Regiones de error `aria-live="polite"` y una región `role="status"` para confirmar el éxito.
- Aviso visual de éxito, limpieza del estado anterior en nuevos intentos y anuncio diferido para envíos válidos consecutivos.
- Diseño desde 320 px y área de mensaje redimensionable verticalmente.

La interfaz conserva los textos originales en inglés y declara `lang="en"`. Estos README documentan el proyecto en dos idiomas; la aplicación no incorpora un selector de idioma.

## Capturas

Capturas reales de la implementación local, tomadas con Chrome 158 a escala 1×. Las imágenes de los estados de error y éxito se obtuvieron mediante el funcionamiento del formulario; los datos de ejemplo son ficticios.

| Vista | Resolución | Captura |
| --- | --- | --- |
| Escritorio | 1440 × 1029 | [Abrir](./assets/images/screenshot-desktop.png) |
| Tablet | 768 × 1024 | [Abrir](./assets/images/screenshot-tablet.png) |
| Móvil | 375 × 1138 | [Abrir](./assets/images/screenshot-mobile-375.png) |
| Móvil estrecho | 320 × 1138 | [Abrir](./assets/images/screenshot-mobile-320.png) |
| Errores y foco de teclado | 1440 × 1029 | [Abrir](./assets/images/screenshot-errors.png) |
| Envío correcto | 1440 × 1029 | [Abrir](./assets/images/screenshot-success.png) |

### Móvil

<img src="./assets/images/screenshot-mobile-375.png" alt="Formulario en una columna a 375 px, con el consentimiento en dos líneas y el botón al final." width="375">

### Errores

![Formulario con los seis mensajes de error, un correo de formato incorrecto y foco visible en First Name.](./assets/images/screenshot-errors.png)

### Éxito

![Formulario con datos ficticios conservados, consulta y consentimiento seleccionados, y aviso Message Sent sobre la tarjeta.](./assets/images/screenshot-success.png)

## Tecnologías utilizadas

- **HTML5:** formulario, etiquetas, `fieldset`, `legend`, controles nativos, `required` y autocompletado.
- **CSS:** propiedades personalizadas, Flexbox, Grid, media queries, propiedades lógicas, `calc()`, `:has()`, `:is()`, `:focus-visible`, `:empty` y anidamiento nativo.
- **JavaScript sin frameworks:** DOM, eventos `submit` e `input`, `ValidityState`, `trim()`, `textContent`, `setTimeout()` y `clearTimeout()`.
- **Recursos locales:** Karla en pesos 400 y 700 con `font-display: swap`, iconos SVG y favicon proporcionados con el reto.
- **Git y GitHub:** control de versiones por hitos y alojamiento estático mediante GitHub Pages.

No se requieren paquetes, compilación ni herramientas de construcción para ejecutar la aplicación. Chrome y Python se utilizaron como herramientas auxiliares para comprobaciones y capturas; no son dependencias de la aplicación.

## Decisiones de implementación

### Semántica y controles

Los radios comparten `name` y se agrupan con `fieldset` y `legend`. El consentimiento usa un checkbox independiente. Se mantiene el comportamiento nativo de Tab, flechas y Espacio, y las etiquetas permiten activar las opciones completas.

Los asteriscos son decorativos para el lector de pantalla mediante `aria-hidden="true"`; la obligatoriedad permanece en los atributos `required`. El foco visible se distingue de la selección y del borde rojo de los campos de texto inválidos.

### Sistema visual y responsive

Los colores, la tipografía, los espacios y los radios reutilizables están centralizados en `:root`. Las clases siguen una organización BEM y se prefieren propiedades lógicas. Las dimensiones usan principalmente `rem`, con interlineado proporcional y unidades de layout cuando corresponden.

La base es móvil: una columna, márgenes laterales y tarjeta capaz de crecer. Desde `40rem` se emplea Grid para nombres y opciones en dos columnas, con un ancho máximo de tarjeta de `46rem`. La altura inicial del mensaje pasa de `15rem` a `10rem` y, desde `64rem`, a `6.5625rem`. Se conserva `resize: vertical`.

En escritorio de al menos `64rem` de ancho y `60rem` de alto, el aviso de éxito se sitúa a `1.5rem` del borde superior sin desplazar la tarjeta. En otras ventanas participa en el flujo para permitir el desplazamiento sin superponer el aviso a los campos.

### Validación y corrección

`novalidate` permite presentar mensajes propios, conservando `required` y consultando `validity.valueMissing` y `validity.typeMismatch`. Para nombres y mensaje se comprueba también el valor obtenido con `trim()`, sin modificar lo que escribió el usuario.

El evento `submit` impide la navegación, ejecuta las seis validaciones y confirma únicamente si todas devuelven `true`. Después del primer intento, el evento `input` vuelve a ejecutar las comprobaciones. Corregir los datos retira los errores, pero no provoca un envío.

Las funciones de comprobación y las de presentación están separadas. Los mensajes se escriben con `textContent` y se comparan antes de volver a asignarlos, evitando actualizaciones de texto idénticas en cada pulsación.

### Anuncios y éxito

Los párrafos de error existen vacíos desde la carga, con `aria-live="polite"` y `aria-atomic="true"`. Se rellenan al detectar errores y se vacían al corregir. La regla `.contact__error:empty` los saca del flujo mientras no tienen contenido, sin usar `hidden` para esas regiones.

La confirmación utiliza una región `role="status"` separada del aviso visual y una clase `visually-hidden`. En cada nuevo intento se cancela el anuncio pendiente, se vacía la región y se oculta el aviso anterior. Si todo es válido, se muestra el aviso y se escribe su anuncio mediante `setTimeout(..., 0)`, separando la limpieza y la actualización en tareas distintas.

El temporizador no cierra el aviso. Los valores se conservan, el aviso permanece hasta el siguiente intento y el foco no se mueve automáticamente.

## Aprendizajes

- Construir primero la estructura y el comportamiento nativo facilita después el diseño y la validación.
- Separar los tokens de diseño de las medidas particulares permite reutilizar decisiones sin crear una variable para cada valor.
- El orden de la cascada importa: `:empty` debe prevalecer sobre los márgenes de los errores de consulta y consentimiento; el borde de error debe mantenerse junto con un foco distinguible.
- `required` no rechaza por sí solo los espacios en campos de texto; `trim()` permite detectarlos sin borrar la entrada.
- Asociar un mensaje mediante `aria-describedby` y anunciar un cambio mediante una región viva resuelve necesidades diferentes.
- Leer un atributo con `getAttribute()` no equivale a modificarlo con `setAttribute()`.
- Las comprobaciones responsive deben incluir límites de breakpoints, altura disponible, errores y zoom.
- Trabajar por hitos y commits descriptivos en inglés ayuda a revisar cambios relacionados: estructura, fundamentos, móvil, responsive, validación y accesibilidad.
- Conviene distinguir desde el principio los requisitos del reto de las mejoras opcionales.

## Pruebas y alcance

Durante el desarrollo se realizaron comprobaciones automatizadas en Chrome sobre Windows mediante un servidor local y perfiles temporales. Las capturas de esta documentación se generaron con Chrome `158.0.8127.109`.

| Área | Comprobaciones registradas |
| --- | --- |
| Responsive | 320, 375, 768 y 1440 px; límites 639/640 y 1023/1024 px; ventanas bajas y límite de altura 959/960 px para el aviso. |
| Reflow y zoom | Zoom real al 200 % y 400 % durante el desarrollo; sin desbordamiento horizontal y con Submit alcanzable mediante scroll en los casos comprobados. |
| Validación | Vacío total, formato de correo incorrecto, espacios, consulta, consentimiento, corrección y conservación de valores. |
| Teclado | Orden de Tab, cambio de radio con flechas, activación de consentimiento con Espacio y foco visible; selección desde la tarjeta. |
| Nuevos intentos | Válido → válido → inválido; envíos rápidos y cancelación de la confirmación pendiente. |
| Presentación | Regiones inicialmente vacías, errores con separación de 8 px y ausencia de reescrituras de mensajes idénticos en los casos comprobados. |
| Recursos | Carga de fuentes, SVG y favicon; sin errores HTTP ni excepciones de JavaScript en las sesiones registradas. |
| Árbol de accesibilidad | Región de éxito disponible con las propiedades de `status`, sin quedar excluida por la ocultación visual. |

El autor dio por completadas las comprobaciones manuales de anuncios con lector de pantalla y la revisión final. No se registraron el lector, el navegador ni sus versiones para esas pruebas manuales. Las comprobaciones automatizadas del DOM y del árbol de accesibilidad no sustituyen una prueba auditiva.

Las capturas corresponden a la versión local. La comprobación de que GitHub Pages publique esta misma versión queda pendiente del siguiente push y de su verificación.

## Ejecución local

Clona el repositorio y abre `index.html` en un navegador moderno. También puedes servir la carpeta por HTTP con Python 3:

```sh
git clone https://github.com/JesuSaid/Contact-form.git
cd Contact-form
python -m http.server 8000 --bind 127.0.0.1
```

Abre [http://127.0.0.1:8000](http://127.0.0.1:8000). No hace falta instalar dependencias. El flujo de validación personalizada requiere JavaScript; el formato del correo no comprueba que la dirección exista ni que pueda recibir mensajes.

## Estructura

```text
Contact-form/
├── assets/
│   ├── fonts/static/       # Karla Regular y Bold
│   └── images/             # Iconos, favicon y capturas reales
├── index.html              # Estructura y regiones accesibles
├── fonts.css               # Fuentes locales
├── styles.css              # Tokens, componentes, estados y responsive
├── script.js               # Validación, corrección y éxito simulado
├── style-guide.md          # Guía visual original
├── README.md               # Documentación en español
└── README-en.md            # Documentación en inglés
```

## Trabajo futuro

Estas mejoras son opcionales y están fuera de la implementación actual:

- Añadir un resumen de errores con un contador de campos afectados.
- Evaluar el traslado automático del foco al primer control inválido, coordinándolo con los anuncios para evitar repeticiones.
- Explorar expresiones regulares para el formato de nombres y apellidos escritos en español, contemplando tildes, `ñ`, `ü`, espacios, guiones y apóstrofos. Una expresión regular valida un formato; no confirma que el nombre sea real ni que esté escrito correctamente.

## Referencias

- [Reto original de Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj) y [guía de estilos incluida](./style-guide.md).
- [Penpot: referencias](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=7d5e2cb5-c062-80eb-8009-0bedd6468514&page-id=7d5e2cb5-c062-80eb-8009-0bedd6468515) y [guía visual](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=7d5e2cb5-c062-80eb-8009-0bedd6468514&page-id=755543aa-1422-80fe-8009-0beff8b3926a).
- [MDN: validación de restricciones HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation).
- [MDN: regiones vivas de ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).
- [MDN: rol `status`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role).

## Autoría y colaboración con IA

Desarrollado por [JesuSaid](https://github.com/JesuSaid). El diseño y los recursos originales pertenecen al reto de Frontend Mentor.

Se utilizó ChatGPT/Codex como apoyo para organizar el trabajo por hitos, explicar conceptos, revisar código, depurar problemas, realizar comprobaciones, tomar capturas y redactar esta documentación. La implementación se trabajó como ejercicio guiado, priorizando comprender cada cambio y separar las funcionalidades exigidas de las propuestas adicionales.
