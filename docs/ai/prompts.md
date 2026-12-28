# PROMPTS

En prompt estare poniendo los creados por mi

## PRIMER PROMPT

Soy un estudiante de DAM que no ha aprendido mucho durante sus dos años de grado y es mi primera vez trabajando con Git. Estoy teniendo problemas al hacer
git pull, git add y git push. Sé ejecutarlos, pero realmente no sé qué hacen. Creo que me ayudaría saber qué ocurre cuando los uso. Quiero que la respuesta
sea lo más fácil de leer posible. Si usas palabras técnicas, quiero que también me las expliques en el momento. No quiero textos excesivamente largos, con un
maxímo de 5 o 6 líneas es suficiente.

## SEGUNDO PROMPT

``` HTML
<section>
            <h2>Tareas</h2>
            <button><h3>Filtro</h3></button>
            <fieldset>
                <legend>Marcada</legend>

                <input type="radio" id="todas" name="casillas">
                <label for="todas">Todas las tareas</label>

                <input type="radio" id="completadas" name="casilla1">
                <label for="completadas">Tareas completadas</label>

                <input type="radio" id="finalizadas" name="casilla2">
                <label for="finalizadas">Tareas finalizadas</label>

                <input type="radio" id="pendientes" name="casilla3">
                <label for="pendientes">Tareas pendientes</label>

            </fieldset>
            <button>Añadir</button>
            <button>Eliminar</button>
            <fieldset>
                <legend>Selecciona una o varias tareas</legend>
                <ul>
                    <li><input type="checkbox" id="tarea" name="tick">
                        <label for="tarea">Primera tarea </label>
                    </li>

                    <li><input type="checkbox" id="tarea" name="tick">
                        <label for="tarea">Segunda tarea</label>
                    </li>
                </ul>
                <button>Finalizar</button>
            </fieldset>

        </section>
```

Quiero que leas este código y si existen errores, quiero que los señales, me expliques por que es un error y  me des una corrección válida.

La corrección quiero que sea un código completo.

## TERCER PROMPT

Escribe JavaScript puro, sin librerías y sin tocar el DOM. Una tarea es un objeto con estos campos: id, nombre, fechaInicio, fechaFin, detalles y estado. El estado solo puede ser "pendiente" o "finalizada". Las fechas son texto con formato "AAAA-MM-DD". Ninguna función modifica el array original.

FUNCIÓN 1: crearTarea(tareas, datos)
Recibe: el array de tareas existentes y un objeto "datos" con nombre, fechaInicio, fechaFin y detalles.
Devuelve: un array nuevo con las tareas anteriores más la nueva. No modifica el array original.
La tarea nueva lleva un id que no use ninguna otra tarea y estado "pendiente".
Reglas:

- nombre es obligatorio. Se ignoran los espacios del principio y del final. Si queda vacío, lanza un error (throw new Error) con un mensaje que explique qué falla
- fechaInicio es opcional. Si no llega, se usa la fecha de hoy.
- fechaFin es obligatoria y no puede ser anterior a fechaInicio (ya con el valor por defecto aplicado). Puede ser igual. Si no se cumple, lanza un error.
- detalles es opcional y tiene un máximo de 500 caracteres. Si se supera, lanza un error.
- Si hay un error, el array original queda intacto.

FUNCIÓN 2: calcularEstadisticas(tareas)
Recibe: el array de tareas.
Devuelve: un objeto con cuatro números: total, pendientes, finalizadas y porcentaje.
Reglas:

- total es el número de tareas del array.
- pendientes es el número de tareas con estado "pendiente".
- finalizadas es el número de tareas con estado "finalizada".
- porcentaje es finalizadas dividido entre total, por 100, redondeado al entero más cercano. Se devuelve como número (50), no como texto ("50%") ni como decimal (0.5).
- Si el array está vacío, los cuatro valores son 0.
Ejemplo: con 4 tareas, 2 pendientes y 2 finalizadas, devuelve { total: 4, pendientes: 2, finalizadas: 2, porcentaje: 50 }.

FUNCIÓN 3: finalizarTarea(tareas, id)
Recibe: el array de tareas y el id de la tarea que se quiere finalizar.
Devuelve: un array nuevo en el que esa tarea tiene el estado "finalizada".
Reglas:

- Si el id no existe, lanza un error (throw new Error) con el mensaje "No se puede modificar una tarea que no existe."
- Si la tarea ya está "finalizada", lanza un error con el mensaje "No se puede finalizar una tarea ya finalizada."
- Primero se comprueba el id y después el estado.

FUNCIÓN 4: devolverEstado(tareas, id)
Recibe: el array de tareas y el id de la tarea que se quiere devolver a pendiente.
Devuelve: un array nuevo en el que esa tarea tiene el estado "pendiente".
Reglas:

- Si el id no existe, lanza un error con el mensaje "No se puede modificar una tarea que no existe."
- Si la tarea no está "finalizada", lanza un error con el mensaje "No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar."
- Primero se comprueba el id y después el estado.

ENTREGA
Las cuatro funciones en un único bloque de código JavaScript, con un comentario breve encima de cada una. No añadas ejemplos de uso.

## CUARTO PROMPT DISEÑO CSS DE TASKFLOW CON EL AGENTE

Contexto: estoy haciendo TaskFlow, una app de tareas en HTML, CSS y JavaScript. Ahora toca el diseño. Mi HTML está en @index.html.

Tarea:

1. Crea un archivo styles.css en la raíz del proyecto y enlázalo desde index.html con una etiqueta ``<link>`` dentro del ``<head>``.

2. En styles.css:
   - Define variables CSS en :root para los colores y la tipografía.
   - Organiza la página con Flexbox: en escritorio, la lista de tareas y el panel de estadísticas van en columnas, y el formulario y los detalles de la tarea van debajo.
   - Añade media queries para que en móvil (hasta unos 600 px) todo quede en una sola columna.
   - Añade estados :hover y :focus a los botones y a los campos del formulario.
3. Estilo: estética de fantasía oscura, como un RPG de mazmorras: fondo casi negro, acentos en rojo sangre y dorado envejecido, bordes marcados y un ligero brillo al pasar el ratón. Con personalidad, pero sin pasarse: tiene que seguir siendo legible y con buen contraste entre texto y fondo. Tipografía de fantasía para los títulos (por ejemplo Cinzel, de Google Fonts) y una fuente clara para el texto normal.

Reglas:

- No cambies los id, los name, los textos ni la estructura del HTML. El JavaScript los usará después. Solo puedes añadir el ``<link>`` y, si hace falta, atributos class.
- No modifiques src/tareas.js ni la carpeta docs.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

### Resultado

- Qué hizo bien: Hizo styles.css con la idea que tenia y solamente toco el index para crear ``<link rel="stylesheet" href="styles.css">``
- Qué hay que tener en cuenta: Los limites del agente.
- Cómo lo revisé: Utilice el comando git --no-pager diff index.html para ver los cambios que había hecho el bot en el index.

## QUINTO PROMPT 

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro (sin librerías). Archivos: @index.html, @styles.css y @src/tareas.js. En tareas.js ya hay cuatro funciones probadas: crearTarea(tareas, datos), calcularEstadisticas(tareas), finalizarTarea(tareas, id) y devolverEstado(tareas, id). No modifican el array original: devuelven uno nuevo, y lanzan Error si algo falla.

Tarea (primera parte de la lógica; sin LocalStorage ni filtros todavía):

1. Crea app.js en la raíz y enlázalo en index.html justo antes de ``</body>``, con los scripts en este orden: src/tareas.js y después app.js.
2. En app.js guarda las tareas en una variable (let tareas = []) y usa SIEMPRE las funciones de tareas.js para crear tareas y calcular estadísticas. No reescribas su lógica.
3. Al enviar el formulario: evita que la página se recargue, lee los campos, llama a crearTarea dentro de un try/catch y, si falla, muestra el mensaje del error en la página, en un elemento visible bajo el formulario. Si va bien, vacía el formulario.
4. Pinta la lista de tareas en el ``<ul>`` usando el ``<template id="plantilla-tarea">``: cada fila con su casilla y su etiqueta con el nombre, y con id y for únicos (por ejemplo a partir del id de la tarea). Quita las dos tareas de ejemplo escritas a mano en el HTML.
5. Actualiza el panel de estadísticas (total, pendientes, finalizadas y porcentaje) cada vez que cambie la lista, con calcularEstadisticas, y también al cargar la página.

Reglas:

- No cambies los id, los name ni los textos que ya existen. Sí puedes añadir id a los elementos que el JavaScript necesite (la lista y los valores de las estadísticas), el elemento del mensaje de error y las etiquetas ``<script>``.
- No modifiques src/tareas.js ni docs. En styles.css solo puedes añadir al final las reglas del mensaje de error.
- Escribe el código sencillo, con funciones pequeñas y comentarios breves en español: tengo que entenderlo.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## SEXTO PROMPT 

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css, @app.js y @src/tareas.js. app.js guarda las tareas en `let tareas = []`, las pinta con pintarLista() y actualiza las estadísticas con pintarEstadisticas(). Cada casilla de la lista tiene el id "tarea-" + el id de la tarea.

Tarea (segunda parte de la lógica; sin LocalStorage ni filtros todavía):

1. En src/tareas.js añade una función eliminarTarea(tareas, id), con el mismo estilo que las otras: no modifica el array original, devuelve uno nuevo y lanza un Error con un mensaje claro si el id no existe. Expórtala en el bloque module.exports. No cambies las otras cuatro funciones.
2. Botón "Finalizar": finaliza las tareas cuyas casillas estén marcadas, usando finalizarTarea de tareas.js. Si no hay ninguna marcada, muestra el mensaje "Selecciona al menos una tarea". Si alguna marcada ya está finalizada, se salta sin error.
3. Botón "Eliminar": elimina las tareas marcadas, usando eliminarTarea. Mismo mensaje si no hay ninguna marcada.
4. Tras cada acción, vuelve a pintar la lista y las estadísticas, y borra el mensaje de error anterior.
5. Las tareas finalizadas se distinguen en la lista: texto tachado, un poco más apagado, y un tick (✓) al final.

Reglas:

- No cambies los id, los name ni los textos que ya existen. Sí puedes añadir id a los botones Finalizar y Eliminar, y una clase a las filas finalizadas.
- Reutiliza el elemento #mensaje-error para los avisos.
- No modifiques docs. En styles.css solo puedes añadir reglas nuevas al final.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## CORRECCIÓN AVISOS DE ERROR

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css y @app.js. Los botones Finalizar y Eliminar ya funcionan, pero cuando no hay ninguna tarea marcada, el aviso "Selecciona al menos una tarea" sale en #mensaje-error, debajo del formulario, lejos de los botones.

Tarea:

1. Crea un aviso nuevo justo debajo del botón Eliminar y otro justo debajo del botón Finalizar, cada uno con su propio id. El aviso de Eliminar sale solo cuando falla Eliminar, y el de Finalizar solo cuando falla Finalizar. Los textos de los avisos no cambian.
2. #mensaje-error se queda solo para los errores del formulario.
3. Cuando se hace cualquier acción (añadir, finalizar o eliminar), se borran los avisos anteriores de los tres sitios.

Reglas:

- No cambies los id, los name ni los textos que ya existen. Solo puedes añadir los dos elementos nuevos con su id.
- No modifiques src/tareas.js ni docs. En styles.css solo puedes añadir reglas nuevas al final.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## ETAPA 3 LOCALSTORAGE

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css, @app.js y @src/tareas.js. app.js guarda las tareas en `let tareas = []` y las pinta con actualizarPantalla(). Las funciones de tareas.js son lógica pura y no tocan la pantalla.

Tarea (tercera parte de la lógica: guardar y cargar; sin filtros todavía):

1. En app.js crea dos funciones pequeñas y separadas del resto: guardarTareas(), que guarda el array `tareas` en LocalStorage como JSON bajo la clave "taskflow-tareas", y cargarTareas(), que lo lee y lo devuelve.
2. Al abrir la página se cargan las tareas guardadas antes de pintar. Si no hay nada guardado, o el contenido está corrupto o no es un array, empieza con una lista vacía y la página no se rompe.
3. Se guarda después de cada cambio: al añadir, finalizar y eliminar.
4. Comprueba cómo crearTarea genera el id y dime si podría repetirse después de eliminar una tarea y volver a añadir otra. No lo cambies: solo avísame.

Reglas:

- No cambies los id, los name ni los textos que ya existen. No hace falta añadir elementos nuevos al HTML.
- No modifiques src/tareas.js, styles.css ni docs.
- Mantén todo lo de LocalStorage en esas dos funciones, para poder cambiarlo más adelante por otra forma de guardar.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## FILTRO

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css y @app.js. app.js guarda las tareas en `let tareas = []`, las guarda en LocalStorage y las pinta con pintarLista(). Cada tarea tiene estado "pendiente" o "finalizada". En el HTML hay un botón "Filtro" y debajo un fieldset con tres radios (ids todas, pendientes y finalizadas, mismo name).

Tarea (cuarta parte de la lógica: filtros):

1. Al cambiar de radio, la lista solo muestra las tareas que corresponden: todas, solo pendientes o solo finalizadas.
2. El filtro solo cambia lo que se dibuja. No toca el array `tareas`, ni lo que se guarda en LocalStorage, y las estadísticas siguen contando todas las tareas.
3. El filtro elegido se mantiene al añadir, finalizar o eliminar tareas.
4. El botón "Filtro" muestra y oculta el fieldset de los radios. Por defecto está oculto, con "Todas" marcada. Mantén actualizado el atributo aria-expanded del botón.
5. Si el filtro elegido no tiene ninguna tarea, aparece el texto "No hay tareas en este filtro" bajo la lista.

Reglas:

- No cambies los id, los name ni los textos que ya existen. Sí puedes añadir un id y el atributo hidden al fieldset del filtro, aria al botón Filtro, y el elemento nuevo del texto de lista vacía con su id.
- No modifiques src/tareas.js ni docs. En styles.css solo puedes añadir reglas nuevas al final.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## AÑADIR

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css y @app.js. Ya hay un botón "Filtro" que muestra y oculta los radios, con hidden y aria-expanded. Mira cómo está hecho y haz lo mismo.

Tarea:

1. La sección "Formulario de Añadir" empieza oculta. El botón "Añadir" la muestra y la oculta. Mantén actualizado aria-expanded en el botón.
2. Después de añadir una tarea correctamente, el formulario se vuelve a ocultar. Si hay un error, se queda abierto para poder corregirlo.
3. Cuando el formulario se abre, el foco se lleva al campo "Nombre tarea".
4. Lo demás sigue funcionando igual.

Reglas:

- No cambies los id, los name ni los textos que ya existen. Sí puedes añadir un id y el atributo hidden a esa sección, y un id y aria al botón Añadir.
- No modifiques src/tareas.js ni docs. En styles.css solo puedes añadir reglas nuevas al final, y solo si hace falta.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## DETALLE DE TAREA

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css y @app.js. La última sección de la página tiene el título "Primera tarea" y datos de ejemplo escritos a mano (estado, fecha inicio, fecha fin y detalles). Cada tarea guardada tiene nombre, estado ("pendiente" o "finalizada"), fechaInicio y fechaFin en formato AAAA-MM-DD, y detalles.

Tarea:

1. Esa sección pasa a mostrar los datos de las tareas marcadas en la lista, en el mismo orden que la lista. Para cada una: nombre, estado, fecha de inicio, fecha de fin y detalles. Las fechas se muestran como dd/mm/aaaa. Si los detalles están vacíos, pon "Sin detalles".
2. Usa un ``<template>`` nuevo para cada bloque de detalle, igual que la lista usa su plantilla.
3. Se actualiza en cuanto se marca o desmarca una casilla, y cada vez que se repinta la lista (al añadir, finalizar, eliminar o filtrar). Al repintar, las casillas quedan sin marcar.
4. Si no hay ninguna tarea marcada, muestra el texto "Selecciona una tarea para ver sus detalles".
5. Cuando el formulario está oculto, esta sección ocupa todo el ancho (solo con CSS).

Reglas:

- No cambies los id, los name ni los textos que ya existen. Excepción: puedes sustituir el contenido de ejemplo de esa sección (el título y los datos escritos a mano) por un contenedor con su id y por el título "Detalles de la tarea".
- Para poner texto usa textContent, nunca innerHTML.
- No modifiques src/tareas.js ni docs. En styles.css solo puedes añadir reglas nuevas al final.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## ARREGLO DE MOVIMIENTO DE BOTONES

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @index.html, @styles.css y @app.js. En la sección "Tareas", el botón Filtro abre y cierra el grupo de opciones #filtro-tareas (tres radios: todas, pendientes y finalizadas). Ahora, al abrirlo, empuja hacia abajo los botones Añadir y Eliminar y la lista, y al cerrarlo todo sube otra vez.

Tarea:

1. Haz que #filtro-tareas se despliegue como un menú flotante justo debajo del botón Filtro, sin mover ningún otro elemento de la página, ni al abrir ni al cerrar.
2. El menú flotante tiene fondo propio y opaco, con el mismo color de panel que ya usa la página, para que se lea encima de lo que tapa. Tiene que quedar por encima de lo que tapa.
3. Los botones Añadir y Eliminar siguen uno al lado del otro y en el mismo sitio, con el filtro abierto o cerrado.
4. El botón Filtro conserva su aspecto y su funcionamiento actuales, incluido aria-expanded.

Reglas:

- Excepción: puedes añadir en index.html un elemento contenedor nuevo, con su id, que agrupe el botón Filtro y #filtro-tareas, para poder colocar el menú. Es lo único que puedes añadir al HTML.
- No cambies los id, los name ni los textos que ya existen.
- No modifiques src/tareas.js ni docs.
- app.js: Solo si es imprescindible, y dímelo en la lista.
- En styles.css solo puedes añadir reglas nuevas al final.
- Código sencillo y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar en cada archivo.

## ANÁLISIS DE TAREAS.JS

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @src/tareas.js y @app.js. tareas.js tiene la lógica de las tareas (crearTarea, calcularEstadisticas, finalizarTarea, devolverEstado, eliminarTarea y dos funciones auxiliares). app.js las usa y enseña en pantalla el mensaje de los errores que lanzan.

Tarea (solo análisis, no edites nada):

1. Dime qué código se repite entre las funciones de tareas.js y se podría reunir en una función auxiliar.
2. Dime qué validaciones faltan. Piensa, por ejemplo, en qué pasa si `tareas` no es un array, si `id` no es un número, si `nombre` no es un texto o si `datos` no llega.
3. Propón de 3 a 5 mejoras (refactor o validación), ordenadas de más a menos útil. Para cada una, dime en una frase qué gana el código y qué riesgo tiene de romper algo.

Reglas:

- No modifiques ningún archivo.
- Ninguna mejora que propongas puede cambiar el texto de los mensajes de error actuales, ni lo que devuelve cada función, ni su nombre, porque app.js depende de ellos.
- Responde en español, con listas cortas y sin pegar código largo.

## REFACTOR Y VALIDACIONES DE TAREAS.JS

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivos: @src/tareas.js, @app.js y @docs/ai/comparativa.md (ahí están los 12 casos de prueba de las funciones).

Tarea:

1. Antes de editar, ejecuta los 12 casos de comparativa.md contra src/tareas.js y dime si pasan todos.
2. Validaciones: al entrar en cada función, si `tareas` no es un array, lanza un Error con un mensaje claro en español. En crearTarea, si `datos` no llega, trátalo como un objeto vacío para que salte el error actual del nombre.
3. Refactor: reúne la búsqueda por `id` de finalizarTarea, devolverEstado y eliminarTarea en una función auxiliar, y haz que las tres la usen. Mantén el orden actual de las comprobaciones y exporta lo mismo que ahora.
4. Al terminar, vuelve a ejecutar los 12 casos y dime el resultado.

Reglas:

- No cambies los mensajes de error actuales, ni lo que devuelve cada función, ni sus nombres, porque app.js depende de ellos.
- No modifiques app.js, styles.css, index.html ni docs.
- Si necesitas un script para probar, créalo fuera del repositorio o bórralo al terminar.
- Código sencillo, funciones pequeñas y comentarios breves en español.
- Antes de editar, dime en una lista corta qué vas a cambiar, incluido el texto de los mensajes de error nuevos.

## DOCUMENTACIÓN JSDOC

Contexto: TaskFlow, app de tareas en HTML, CSS y JavaScript puro. Archivo: @src/tareas.js. Cada tarea es un objeto con id, nombre, fechaInicio, fechaFin (texto AAAA-MM-DD), detalles y estado ("pendiente" o "finalizada").

Tarea:

1. Añade documentación JSDoc en español a todas las funciones de tareas.js (crearTarea, calcularEstadisticas, finalizarTarea, devolverEstado, eliminarTarea, comprobarLista, buscarTarea, fechaDeHoy y esFecha).
2. Cada bloque lleva: una frase de qué hace la función, un @param por parámetro (con su tipo y qué es), un @returns (con su tipo) y un @throws por cada error que puede lanzar (cuándo y con qué mensaje).
3. Define el tipo Tarea una sola vez con @typedef (con @property para cada campo) y úsalo en los @param y @returns.
4. Si una función ya tiene un comentario corto encima, sustitúyelo por su JSDoc para no tener los dos.
5. Al terminar, ejecuta los 12 casos de @docs/ai/comparativa.md y dime que siguen pasando.

Reglas:

- Solo comentarios: no cambies ninguna línea de código, ni los mensajes de error, ni lo que se exporta.
- No modifiques ningún otro archivo.
- Antes de editar, dime en una lista corta qué vas a cambiar.
