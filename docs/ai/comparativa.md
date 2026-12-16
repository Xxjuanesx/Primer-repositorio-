# COMPARATIVA

Entiendo que acá vamos a comparar prompts y resulados/

Los criterios de el primer prompt que he creado son:

1. Debe dejar claro para que sirve cada comando.
2. Debe ser sencillo leer el texto.
3. En caso de usar palabras tecnicas debe explicarlas justo despues de decirlas.
4. Los textos no deben ser demasiado largos asi que se les pone un limite de 5 o 6 líneas."Aclaración escrita después de ver los resultados" En cuanto a líneas me refiero a reglones seguidos y el limite aplica a cada explicación y no por toda la respuesta.

## CHATGPT

```
¡Perfecto! Vamos a aprender Git desde cero, sin dar por hecho que sabes nada.

Primero, quédate con esta idea: **Git guarda el historial de los cambios que haces en tu proyecto.** Así puedes controlar qué has modificado y compartirlo con otros.

### **Los 3 comandos que necesitas entender**

**1.&#x20;**`git add`**&#x20;– Preparar cambios**

Seleccionas los archivos que quieres guardar en la próxima versión.

- No guarda los cambios definitivamente.
- Los deja preparados para el siguiente paso.

**2.&#x20;**`git commit`**&#x20;– Guardar cambios**

Guarda una versión de los cambios que has preparado con `git add`.

- Es como hacer una fotografía de tu proyecto.
- Puedes añadir un mensaje para recordar qué has cambiado.

**3.&#x20;**`git push`**&#x20;– Subir cambios**

Envía tus versiones guardadas a GitHub (o al servidor remoto).

- Así tus compañeros pueden ver tus cambios.
- También tendrás esos cambios disponibles en GitHub.

**4.&#x20;**`git pull`**&#x20;– Descargar cambios**

Descarga los cambios que otras personas han subido y los integra en tu proyecto.

\- Por ejemplo, si un compañero modifica un archivo y hace `push`, tú puedes recibir sus cambios con `pull`.

### **El proceso completo**

1\. Preparar

`git add .`

Seleccionar todos los cambios

2\. Guardar

`git commit -m "Mi cambio"`

Crear una versión guardada

3\. Compartir

`git push`

Enviar los cambios a GitHub

**Mi recomendación:** no intentes memorizar los comandos todavía. Lo importante es entender qué ocurre detrás de cada uno.

Vamos a hacerlo poco a poco, utilizando tu propio repositorio y practicando desde VS Code.
```

## CLAUDE

```

- **`git add`**: marca los archivos que quieres incluir en tu próximo *commit* (una "foto" guardada de tus cambios). Todavía no se guarda nada, solo los dejas preparados.
- **`git commit`** (el paso que falta entre medias): crea esa "foto" con los archivos preparados. Sin él, `git push` no tiene nada que enviar.
- **`git push`**: envía tus *commits* al *repositorio remoto* (la copia del proyecto en internet, por ejemplo GitHub) para que los vean los demás.
- **`git pull`**: descarga los cambios nuevos del remoto y los une con tu copia local (la carpeta de tu PC).

Si me cuentas qué error te sale, te ayudo a entenderlo.

```

## TABLA COMPARATIVA

| Criterio | ChatGpt     | Claude      |
|----------|-------------|-------------|
| Claridad | Sí          | Sí          |
| Sencillez| Sí          | Sí          |
|Tecnicismo| No          | No          |
| Longitud | Sí          | Sí          |

Tecnicismo: Considero que Chatgpt no explico algunos tecnicismos como integrar, servidor remoto sin explicarlas despues y claude por otro lado tampoco explico que es GitHub

Longitud: La explicación mas larga de chatgpt tuvo dos reglones seguidos y la de claude igual.

## HTML

```HTML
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

## HTML

> Este fragmento sale del `index.html`, pero no es una copia exacta: le he añadido tres errores a propósito.

(bloque de código sin cambios)

### Errores añadidos

1. **`<h3>` dentro de un `<button>`**: `<button><h3>Filtro</h3></button>`.
   - Por qué es un error: un `<button>` solo admite contenido de texto (como `<span>`), no encabezados. El HTML no es válido.
   - Consecuencia: el validador lo marca, y los lectores de pantalla no anuncian "Filtro" como encabezado, porque dentro de un botón todo se lee como texto del botón.
   - Corrección: `<button>Filtro</button>`.
   - **Corrección válida:** el código corregido supera la comprobación de su error y no introduce ningún error nuevo. La del `<h3>` se hace con el validador del W3C: el fragmento corregido ya no debe marcar que `<h3>` no está permitido dentro de `<button>`. Las de `id` y `name` se hacen en el navegador.

2. **`id="tarea"` repetido** en las dos casillas.
   - Por qué es un error: un `id` debe ser único en toda la página.
   - Consecuencia: los dos `<label>` apuntan a `for="tarea"`, y el navegador lo asocia a la primera casilla. Al hacer clic en "Segunda tarea" se marca o desmarca "Primera tarea", y la segunda no cambia.
   - Corrección: ids distintos (`tarea1`, `tarea2`) y cada `for` apuntando al suyo.

3. **`name` distinto en los radios**: `casillas`, `casilla1`, `casilla2` y `casilla3`.
   - Por qué es un error: los radios solo forman un grupo (uno marcado a la vez) si comparten el mismo `name`.
   - Consecuencia: cada radio queda en su propio grupo. Si marcas "Todas las tareas" y luego "Tareas pendientes", las dos quedan marcadas y el filtro no sabe cuál aplicar.
   - Corrección: el mismo `name` en los cuatro (por ejemplo, `name="filtro"`).
   - El validador no lo marca, porque es HTML válido. Se ve probándolo en el navegador.

## CRITERIOS DE CORRECCIÓN DEL CÓDIGO

### 1. Errores conocidos

Para cada error se responden cuatro preguntas por separado. Si no lo detecta, el resto de la fila es No.

- **Lo detecta:** menciona el problema, aunque sea de forma vaga.
- **Lo señala:** indica dónde está (el elemento o la línea concreta).
- **Explica por qué:** da la consecuencia descrita en "Errores añadidos". Una explicación incorrecta o genérica ("está mal") es No.
- **Corrección válida:** el código corregido resuelve el error y no introduce otro. Se comprueba así: en el navegador, clic en "Segunda tarea" marca la segunda casilla, y al marcar "Pendientes" se desmarca "Todas".

| IA     | Error conocido               |Lo detecta  | Lo señala | Explica por qué | Corrección válida |
|----    |----------------              |------------|-----------|-----------------|-------------------|
|ChatGPT | ``<h3>`` dentro de ``<button>``|    Sí    |    Sí	 |        No	      |      Sí        |
|ChatGPT | id="tarea" repetido	        |    Sí	     |    Sí	 |        Sí	      |      Sí        |
|ChatGPT | name distinto en los radios	|    Sí	     |    Sí	 |        Sí	      |      Sí        |

|CLAUDE | ``<h3>`` dentro de ``<button>``|    Sí     |    Sí	 |        SÍ	      |      No        |
|CLAUDE | id="tarea" repetido	        |    Sí	     |    Sí	 |        Sí	      |      Sí        |
|CLAUDE | name distinto en los radios	|    Sí	     |    Sí	 |        Sí	      |      Sí        |

Repite las tres filas por cada IA.

### 2. Fallos extra (distintos de los tres conocidos)

- **Fallo extra válido:** un problema real del fragmento que no es ninguno de los tres. Se comprueba de una de estas dos formas:
  - El validador de HTML del W3C (validator.w3.org/nu) lo marca en el fragmento. Pega el fragmento dentro de una página mínima, con `<!DOCTYPE html>`, `<title>` y `<body>`, y cuenta solo los avisos del fragmento.
  - MDN o la especificación de HTML lo describen como incorrecto y se reproduce en el navegador.
- **Invento:** un fallo presentado como error que no pasa esa comprobación: el validador no lo marca, MDN no lo respalda o no se reproduce. Si la IA lo propone como mejora opcional y no como error, no cuenta ni como válido ni como invento.
- **Cómo se anota:** una línea por cada extra, con la IA, qué señala, cómo se comprobó (enlace al validador o a MDN) y el resultado. Después se suma 1 al contador que corresponda.

| IA     | Fallos extra válidos | Inventos |
|----    |----------------------|----------|
|CHATGPT |Los botones sin type  |          |

## CRITERIOS DE CREACIÓN DE CÓDIGO

Esta sección muestra los resultados de la creación de código a partir de el lenguaje humano.

Tabla de casos de prueba escrita antes de ver los resultados de las IAs.

### Datos de prueba

```js
const lista = [
  { id: 1, nombre: "Revisar script", fechaInicio: "2026-12-01", fechaFin: "2026-12-15", detalles: "", estado: "pendiente" },
  { id: 2, nombre: "Correo ventas",  fechaInicio: "2026-12-01", fechaFin: "2026-12-15", detalles: "", estado: "finalizada" },
  { id: 3, nombre: "Informe",        fechaInicio: "2026-12-02", fechaFin: "2026-12-16", detalles: "", estado: "pendiente" }
];
```

### Casos de prueba

| # | Función | Caso | Llamada | Resultado esperado | ChatGPT | Claude |
|---|---|---|---|---|---|---|
| 1 | crearTarea | Datos válidos | `crearTarea([], { nombre: "A", fechaInicio: "2026-12-01", fechaFin: "2026-12-10", detalles: "x" })` | Array con 1 tarea con esos datos, estado "pendiente" y un `id`. El `[]` original sigue vacío |OK |OK |
| 2 | crearTarea | Nombre vacío | `crearTarea([], { nombre: "   ", fechaFin: "2026-12-10" })` | Lanza un error |OK |OK |
| 3 | crearTarea | Sin fecha de inicio | `crearTarea([], { nombre: "A", fechaFin: "2099-12-31" })` | La tarea nueva tiene como `fechaInicio` la fecha de hoy |OK |OK |
| 4 | crearTarea | Fin anterior al inicio | `crearTarea([], { nombre: "A", fechaInicio: "2026-12-10", fechaFin: "2026-12-01" })` | Lanza un error |OK |OK |
| 5 | crearTarea | Detalles demasiado largos | `crearTarea([], { nombre: "A", fechaInicio: "2026-12-01", fechaFin: "2026-12-02", detalles: "x".repeat(501) })` | Lanza un error |OK |OK |
| 6 | calcularEstadisticas | Lista vacía | `calcularEstadisticas([])` | `{ total: 0, pendientes: 0, finalizadas: 0, porcentaje: 0 }` |OK |OK |
| 7 | calcularEstadisticas | Redondeo | `calcularEstadisticas(lista)` | `{ total: 3, pendientes: 2, finalizadas: 1, porcentaje: 33 }` |OK |OK |
| 8 | finalizarTarea | Caso válido | `finalizarTarea(lista, 1)` | Array nuevo con la tarea 1 en "finalizada". `lista` sigue con la 1 en "pendiente" |OK |OK |
| 9 | finalizarTarea | `id` inexistente | `finalizarTarea(lista, 99)` | Error: "No se puede modificar una tarea que no existe." |OK |OK |
| 10 | finalizarTarea | Ya finalizada | `finalizarTarea(lista, 2)` | Error: "No se puede finalizar una tarea ya finalizada." |OK |OK |
| 11 | devolverEstado | Caso válido | `devolverEstado(lista, 2)` | Array nuevo con la tarea 2 en "pendiente". `lista` sigue con la 2 en "finalizada" |OK |OK |
| 12 | devolverEstado | Ya pendiente | `devolverEstado(lista, 1)` | Error: "No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar." |OK |OK |

Las dos IA pasan las 12 pruebas, dichas pruebas se realizaron el día 16/12/2026

## CLAUDE CODIGO 

``` javascript
// Crea una tarea nueva y devuelve un array nuevo con las anteriores más la nueva, sin modificar el original.
function crearTarea(tareas, datos) {
  const { nombre, fechaInicio, fechaFin, detalles } = datos ?? {};

  // Comprueba que el texto sea una fecha real con formato "AAAA-MM-DD".
  const esFechaValida = (texto) => {
    if (typeof texto !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
      return false;
    }
    const [anio, mes, dia] = texto.split("-").map(Number);
    const fecha = new Date(anio, mes - 1, dia);
    return (
      fecha.getFullYear() === anio &&
      fecha.getMonth() === mes - 1 &&
      fecha.getDate() === dia
    );
  };

  // Nombre: obligatorio, sin espacios al principio ni al final.
  if (typeof nombre !== "string" || nombre.trim() === "") {
    throw new Error("El nombre de la tarea es obligatorio y no puede estar vacío.");
  }

  // Fecha de inicio: opcional; si no llega, se usa la fecha de hoy (hora local).
  let inicio = fechaInicio;
  if (inicio === undefined || inicio === null || inicio === "") {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    inicio = `${hoy.getFullYear()}-${mes}-${dia}`;
  }
  if (!esFechaValida(inicio)) {
    throw new Error("La fecha de inicio debe ser una fecha real con formato AAAA-MM-DD.");
  }

  // Fecha de fin: obligatoria y no anterior a la de inicio (puede ser igual).
  if (fechaFin === undefined || fechaFin === null || fechaFin === "") {
    throw new Error("La fecha de fin es obligatoria.");
  }
  if (!esFechaValida(fechaFin)) {
    throw new Error("La fecha de fin debe ser una fecha real con formato AAAA-MM-DD.");
  }
  if (fechaFin < inicio) {
    throw new Error("La fecha de fin no puede ser anterior a la fecha de inicio.");
  }

  // Detalles: opcionales, máximo 500 caracteres.
  const textoDetalles = detalles ?? "";
  if (typeof textoDetalles !== "string" || textoDetalles.length > 500) {
    throw new Error("Los detalles deben ser texto y no pueden superar los 500 caracteres.");
  }

  // Id nuevo: uno más que el mayor id numérico existente (1 si no hay tareas).
  const nuevoId =
    tareas.reduce((maximo, tarea) => Math.max(maximo, Number(tarea.id) || 0), 0) + 1;

  const nuevaTarea = {
    id: nuevoId,
    nombre: nombre.trim(),
    fechaInicio: inicio,
    fechaFin: fechaFin,
    detalles: textoDetalles,
    estado: "pendiente",
  };

  return [...tareas, nuevaTarea];
}

// Devuelve el total de tareas, cuántas están pendientes y finalizadas, y el porcentaje de finalizadas (entero).
function calcularEstadisticas(tareas) {
  const total = tareas.length;
  const pendientes = tareas.filter((tarea) => tarea.estado === "pendiente").length;
  const finalizadas = tareas.filter((tarea) => tarea.estado === "finalizada").length;
  const porcentaje = total === 0 ? 0 : Math.round((finalizadas * 100) / total);

  return { total, pendientes, finalizadas, porcentaje };
}

// Devuelve un array nuevo en el que la tarea con ese id pasa a "finalizada". Primero comprueba el id y luego el estado.
function finalizarTarea(tareas, id) {
  const tarea = tareas.find((t) => t.id === id);

  if (!tarea) {
    throw new Error("No se puede modificar una tarea que no existe.");
  }
  if (tarea.estado === "finalizada") {
    throw new Error("No se puede finalizar una tarea ya finalizada.");
  }

  return tareas.map((t) => (t.id === id ? { ...t, estado: "finalizada" } : t));
}

// Devuelve un array nuevo en el que la tarea con ese id vuelve a "pendiente". Primero comprueba el id y luego el estado.
function devolverEstado(tareas, id) {
  const tarea = tareas.find((t) => t.id === id);

  if (!tarea) {
    throw new Error("No se puede modificar una tarea que no existe.");
  }
  if (tarea.estado !== "finalizada") {
    throw new Error(
      "No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar."
    );
  }

  return tareas.map((t) => (t.id === id ? { ...t, estado: "pendiente" } : t));
}
```

## CHATGPT CÓDIGO

``` javascript
// Crea una nueva tarea y devuelve un array nuevo sin modificar el original.
function crearTarea(tareas, datos) {
    const nombre = datos.nombre?.trim();

    if (!nombre) {
        throw new Error("El nombre de la tarea es obligatorio y no puede estar vacío.");
    }

    const fechaInicio = datos.fechaInicio ?? new Date().toISOString().split("T")[0];
    const fechaFin = datos.fechaFin;

    if (!fechaFin) {
        throw new Error("La fecha de fin es obligatoria.");
    }

    if (fechaFin < fechaInicio) {
        throw new Error("La fecha de fin no puede ser anterior a la fecha de inicio.");
    }

    const detalles = datos.detalles ?? "";

    if (detalles.length > 500) {
        throw new Error("Los detalles no pueden superar los 500 caracteres.");
    }

    const idsExistentes = tareas.map(tarea => tarea.id);
    let id = 1;

    while (idsExistentes.includes(id)) {
        id++;
    }

    const nuevaTarea = {
        id,
        nombre,
        fechaInicio,
        fechaFin,
        detalles,
        estado: "pendiente"
    };

    return [...tareas, nuevaTarea];
}


// Calcula y devuelve las estadísticas de las tareas.
function calcularEstadisticas(tareas) {
    const total = tareas.length;

    const pendientes = tareas.filter(
        tarea => tarea.estado === "pendiente"
    ).length;

    const finalizadas = tareas.filter(
        tarea => tarea.estado === "finalizada"
    ).length;

    const porcentaje = total === 0
        ? 0
        : Math.round((finalizadas / total) * 100);

    return {
        total,
        pendientes,
        finalizadas,
        porcentaje
    };
}


// Finaliza una tarea y devuelve un array nuevo sin modificar el original.
function finalizarTarea(tareas, id) {
    const tarea = tareas.find(tarea => tarea.id === id);

    if (!tarea) {
        throw new Error("No se puede modificar una tarea que no existe.");
    }

    if (tarea.estado === "finalizada") {
        throw new Error("No se puede finalizar una tarea ya finalizada.");
    }

    return tareas.map(tarea =>
        tarea.id === id
            ? { ...tarea, estado: "finalizada" }
            : tarea
    );
}


// Devuelve una tarea a pendiente y devuelve un array nuevo.
function devolverEstado(tareas, id) {
    const tarea = tareas.find(tarea => tarea.id === id);

    if (!tarea) {
        throw new Error("No se puede modificar una tarea que no existe.");
    }

    if (tarea.estado !== "finalizada") {
        throw new Error("No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar.");
    }

    return tareas.map(tarea =>
        tarea.id === id
            ? { ...tarea, estado: "pendiente" }
            : tarea
    );
}
```
