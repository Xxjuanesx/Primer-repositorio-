# FLUJOS DE TRABAJO

## FLUJO DE COMPARACIÓN ENTRE CHATGPT Y CLAUDE

1. Elijo qué quiero comparar: explicar conceptos (prueba 1), detectar errores en código (prueba 2) y generar funciones desde lenguaje natural (prueba 3).
2. Preparo el material con la respuesta conocida. En la prueba 2, un HTML con tres errores que yo conocía. En la prueba 3, unos datos de prueba con el resultado que debía salir en cada caso.
3. Escribo los criterios antes de ver ningún resultado. Cada criterio tiene que poder comprobarse con Sí o No, y apunto una nota de evidencia por celda. En la prueba 3, una tabla de 12 casos con la llamada y el resultado esperado.
4. Escribo el prompt y lo reviso con ayuda de una IA. Indico qué quiero, en qué formato y los casos límite, y evito las frases ambiguas.
5. Lanzo exactamente el mismo prompt en un chat nuevo de ChatGPT y en un chat nuevo de Claude. Claude va fuera del proyecto para que las instrucciones del proyecto no influyan en su respuesta.
6. Guardo las respuestas completas, en bloques de código, en `comparativa.md`.
7. Compruebo los resultados con herramientas y no a ojo: leyendo y contando en la prueba 1, con el validador de HTML y el navegador en la prueba 2, y ejecutando los 12 casos en la consola del navegador en la prueba 3.
8. Anoto aparte los fallos extra y las observaciones, y separo lo que se puede comprobar de mi impresión personal.
9. Escribo las reflexiones: qué ha pasado, qué hipótesis tengo y qué límites tiene la prueba.
10. Lo guardo todo en `docs/ai` y lo subo con rama nueva, commit con mensaje claro, push y Pull Request.

### QUÉ HE APRENDIDO DE ESTE FLUJO

- Un prompt ambiguo da respuestas distintas. En la prueba 1, "5 o 6 líneas" no dejaba claro si era por explicación o en total. Un prompt preciso, con casos límite y mensajes exactos, da respuestas comparables: en la prueba 3 las dos pasaron los 12 casos.
- Los criterios van antes de los resultados. Si tengo que aclarar o corregir uno después, lo dejo anotado: la longitud en la prueba 1 y el caso 2 de la prueba 3, que podía dar error por la fecha y no por el nombre.

## FLUJO CON CURSOR

1. Creo una rama nueva desde un `main` actualizado (`feature/flujocursor`) antes de tocar ningún archivo.
2. Instalo Cursor y abro la carpeta del repositorio con el botón IDE.
3. Escribo un prompt para el agente y le doy los archivos del proyecto como contexto con `@`: le pido crear `src/tareas.js` con las cuatro funciones de mi prompt de la prueba 3.
4. El agente lee el repositorio (explora 5 archivos) y crea el archivo en 53 segundos.
5. Antes de aceptar, reviso el código y pregunto por lo que no pedí en el prompt: `fechaDeHoy`, `esFecha` y el bloque `module.exports`.
6. Acepto el archivo (Keep).
7. El agente me avisa de que no hay Node en el equipo y no puede ejecutar las pruebas. Instalo Node (v26.15.0) y le pido que ejecute los 12 casos de la comparativa sin modificar ningún archivo. Pasan los 12.
8. Selecciono la función `esFecha`, la añado al chat y pido que compruebe que la fecha existe en el calendario.
9. Reviso el cambio antes de aceptarlo. Además de `esFecha`, el agente también cambió los mensajes de error de `crearTarea`. Lo acepto.
10. Vuelvo a ejecutar los 12 casos: siguen pasando.
11. Compruebo con `git status` que solo han cambiado los archivos esperados y hago el commit.

## ATAJOS

| Acción | Atajo |
|---|---|
| Abrir la paleta de comandos | `Ctrl+Shift+P` |
| Abrir el chat | `Ctrl+I` |
| Nueva pestaña de chat | `Ctrl+N` |
| Cancelar la respuesta del chat (con el cuadro de texto activo) | `Ctrl+Shift+Backspace` |
| Aceptar el cambio del agente (Keep) | `Ctrl+Shift+Y` |
| Deshacer el cambio del agente (Undo), con un cambio pendiente | `Ctrl+N` |
| Aceptar el archivo entero (Keep File) | `Ctrl+Enter` |

## ## Flujo de comparación entre ChatGPT y Claude

1. Elijo qué quiero comparar: explicar conceptos (prueba 1), detectar errores en código (prueba 2) y generar funciones desde lenguaje natural (prueba 3).
2. Preparo el material con la respuesta conocida. En la prueba 2, un HTML con tres errores que yo conocía. En la prueba 3, unos datos de prueba con el resultado que debía salir en cada caso.
3. Escribo los criterios antes de ver ningún resultado. Cada criterio tiene que poder comprobarse con Sí o No, y apunto una nota de evidencia por celda. En la prueba 3, una tabla de 12 casos con la llamada y el resultado esperado.
4. Escribo el prompt y lo reviso con ayuda de una IA. Indico qué quiero, en qué formato y los casos límite, y evito las frases ambiguas.
5. Lanzo exactamente el mismo prompt en un chat nuevo de ChatGPT y en un chat nuevo de Claude. Claude va fuera del proyecto para que las instrucciones del proyecto no influyan en su respuesta.
6. Guardo las respuestas completas, en bloques de código, en `comparativa.md`.
7. Compruebo los resultados con herramientas y no a ojo: leyendo y contando en la prueba 1, con el validador de HTML y el navegador en la prueba 2, y ejecutando los 12 casos en la consola del navegador en la prueba 3.
8. Anoto aparte los fallos extra y las observaciones, y separo lo que se puede comprobar de mi impresión personal.
9. Escribo las reflexiones: qué ha pasado, qué hipótesis tengo y qué límites tiene la prueba.
10. Lo guardo todo en `docs/ai` y lo subo con rama nueva, commit con mensaje claro, push y Pull Request.

### Qué he aprendido de este flujo

- Un prompt ambiguo da respuestas distintas. En la prueba 1, "5 o 6 líneas" no dejaba claro si era por explicación o en total. Un prompt preciso, con casos límite y mensajes exactos, da respuestas comparables: en la prueba 3 las dos pasaron los 12 casos.
- Los criterios van antes de los resultados. Si tengo que aclarar o corregir uno después, lo dejo anotado: la longitud en la prueba 1 y el caso 2 de la prueba 3, que podía dar error por la fecha y no por el nombre.

## MEJORAS DE PRODUCTIVIDAD

| Antes | Ahora |
|---|---|
| Copiaba el código de un chat y lo pegaba a mano en un archivo | El agente crea el archivo dentro del repositorio: cuatro funciones en 53 segundos |
| Tenía que pegar el contexto en cada chat | Con `@` el agente lee mis archivos: exploró 5 archivos él solo |
| Ejecutaba los casos de prueba a mano, uno a uno, en la consola del navegador | El agente ejecuta los 12 casos con Node y me da un informe. Lo repito tras cada cambio |
| Para cambiar algo, copiaba el código al chat y lo volvía a pegar | Selecciono la función, la añado al chat y veo el cambio marcado en el archivo para aceptarlo (Keep) o deshacerlo (Undo) |

Precaución: el agente puede cambiar más de lo que pido (tocó los mensajes de error de `crearTarea`), así que reviso siempre el cambio antes de aceptarlo.

Con el cuarto prompt el agente cambio dos archivos a la vez que fueron index.html y styles.css, luego para revisar que realizo correctamente el promt con las instrucciones que se le dio use el comando git --no-pager diff index.html.

## CÓMO TRABAJÉ CON EL AGENTE

1. Le paso los prompts al agente, esos prompts siempre tienen un contexto, una tarea y unas reglas.

2. Reviso la lista de cambios que el agente.

3. Uso ``git --no-pager diff`` para ver qué cambios hizo, siempre reviso el resultado viendo que cumple con las reglas por ejemplo no cambia ningún id ni name.

4. Pruebo en el navegador si los cambios estan bien y que funcione.

5. Si todo esta bien pincho Keep All que le dice al editor ``acepto estos cambios`` .

6. El ``git add`` luego el commit y por último el Pull Request.
