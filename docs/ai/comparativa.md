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
