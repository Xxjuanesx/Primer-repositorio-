// Lista de tareas en memoria. Las funciones de tareas.js no la modifican: devuelven un array nuevo.
let tareas = [];

const formulario = document.querySelector("form");
const listaTareas = document.querySelector("#lista-tareas");
const plantillaTarea = document.querySelector("#plantilla-tarea");
const mensajeError = document.querySelector("#mensaje-error");

// Lee los campos del formulario y los deja en el objeto que espera crearTarea.
function leerFormulario() {
    return {
        nombre: document.querySelector("#tareanombre").value,
        fechaInicio: document.querySelector("#fechainicio").value,
        fechaFin: document.querySelector("#fechafin").value,
        detalles: document.querySelector("#detalles").value,
    };
}

// Dibuja una fila por cada tarea, copiando la plantilla del HTML.
function pintarLista() {
    listaTareas.replaceChildren();

    for (const tarea of tareas) {
        const fila = plantillaTarea.content.cloneNode(true);
        const casilla = fila.querySelector("input");
        const etiqueta = fila.querySelector("label");
        const idCasilla = "tarea-" + tarea.id;

        casilla.id = idCasilla;
        casilla.name = "tick";
        etiqueta.setAttribute("for", idCasilla);
        etiqueta.textContent = tarea.nombre;

        listaTareas.appendChild(fila);
    }
}

// Escribe en el panel los números que calcula calcularEstadisticas.
function pintarEstadisticas() {
    const estadisticas = calcularEstadisticas(tareas);

    document.querySelector("#stat-total").textContent = estadisticas.total;
    document.querySelector("#stat-pendientes").textContent = estadisticas.pendientes;
    document.querySelector("#stat-finalizadas").textContent = estadisticas.finalizadas;
    document.querySelector("#stat-porcentaje").textContent = estadisticas.porcentaje + "%";
}

function actualizarPantalla() {
    pintarLista();
    pintarEstadisticas();
}

function mostrarError(texto) {
    mensajeError.textContent = texto;
}

// Al enviar: no recargar, intentar crear la tarea y, si falla, mostrar el error.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    try {
        tareas = crearTarea(tareas, leerFormulario());
        mostrarError("");
        formulario.reset();
        actualizarPantalla();
    } catch (error) {
        mostrarError(error.message);
    }
});

// Al cargar, la lista está vacía y las estadísticas deben mostrarlo.
actualizarPantalla();
