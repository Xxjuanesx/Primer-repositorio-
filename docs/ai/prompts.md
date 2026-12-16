# PROMPTS

En prompt estare poniendo los creados por mi

## PRIMER PROMPT

Soy un estudiante de DAM que no ha aprendido mucho durante sus dos años de grado y es mi primera vez trabajando con Git. Estoy teniendo problemas al hacer
git pull, git add y git push. Sé ejecutarlos, pero realmente no sé qué hacen. Creo que me ayudaría saber qué ocurre cuando los uso. Quiero que la respuesta
sealo más fácil de leer posible. Si usas palabras técnicas, quiero que también me las expliques en el momento. No quiero textos excesivamente largos, con un
maximo de 5 o 6 lineas es suficiente.

## SEGUNDO PROMT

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
