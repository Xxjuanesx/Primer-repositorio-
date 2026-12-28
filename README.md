# TaskFlow

Aplicación web para organizar tareas: se crean, se filtran, se finalizan y se eliminan, y los datos se guardan en el propio navegador. Está hecha con HTML, CSS y JavaScript puro, sin frameworks.

**Pruébala aquí:** https://primer-repositorio-kappa.vercel.app/

## Características

- Crear tareas con nombre, fecha de inicio, fecha de fin y detalles.
- Marcar tareas como finalizadas y eliminarlas.
- Filtrar la lista por todas, pendientes o finalizadas.
- Ver los detalles de las tareas seleccionadas.
- Estadísticas en tiempo real: total, pendientes, finalizadas y porcentaje completado.
- Los datos se guardan en LocalStorage y siguen ahí al recargar la página.
- Diseño adaptable a móvil y escritorio.

## Tecnologías

- HTML5 y CSS3 (variables, Flexbox y media queries)
- JavaScript, sin librerías
- LocalStorage
- Git y GitHub
- Vercel, para el despliegue

## Uso

1. Pulsa **Añadir**, rellena el formulario y envíalo.
2. Marca una o varias tareas de la lista para ver sus detalles, finalizarlas o eliminarlas.
3. Usa **Filtro** para ver todas, solo las pendientes o solo las finalizadas.

Cada navegador guarda su propia lista: lo que añadas en uno no aparece en otro navegador ni en otro dispositivo.

## Ejecutarlo en tu ordenador

```
git clone https://github.com/Xxjuanesx/Primer-repositorio-.git
```

Abre `index.html` en el navegador. No hay que instalar nada.

## Estructura

```
index.html       Estructura de la página
styles.css       Estilos
app.js           Interfaz: formulario, lista, filtros y LocalStorage
src/tareas.js    Funciones de las tareas, sin tocar la página
docs/ai/         Documentación del trabajo con herramientas de IA
```

## Estado del proyecto

Fase 1 (aplicación web) casi terminada: queda revisar la accesibilidad con teclado. Próximos pasos: refactorizar y documentar el código, y crear un servidor con Node.js y Express para guardar las tareas fuera del navegador.

## Pruebas

Las funciones de `src/tareas.js` se probaron con 12 casos (resultados en `docs/ai/comparativa.md`). La interfaz se probó a mano en Chrome.