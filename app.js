// Lista de tareas en memoria. Las funciones de tareas.js no la modifican: devuelven un array nuevo.
let tareas = [];

const CLAVE_TAREAS = "taskflow-tareas";

// Guarda el array de tareas en el navegador.
function guardarTareas() {
    localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}

// Lee las tareas guardadas. Si no hay nada, o el contenido no sirve, devuelve una lista vacía.
function cargarTareas() {
    try {
        const guardado = localStorage.getItem(CLAVE_TAREAS);
        if (!guardado) {
            return [];
        }

        const leidas = JSON.parse(guardado);
        if (!Array.isArray(leidas)) {
            return [];
        }

        return leidas;
    } catch (error) {
        return [];
    }
}

const formulario = document.querySelector("form");
const listaTareas = document.querySelector("#lista-tareas");
const plantillaTarea = document.querySelector("#plantilla-tarea");
const mensajeError = document.querySelector("#mensaje-error");
const avisoEliminar = document.querySelector("#aviso-eliminar");
const avisoFinalizar = document.querySelector("#aviso-finalizar");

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

        if (tarea.estado === "finalizada") {
            fila.querySelector("li").classList.add("tarea-finalizada");
        }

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

// Vacía el aviso del formulario y los de los dos botones.
function borrarAvisos() {
    mensajeError.textContent = "";
    avisoEliminar.textContent = "";
    avisoFinalizar.textContent = "";
}

// Ids de las casillas marcadas. El id del HTML es "tarea-" más el id de la tarea.
function idsMarcados() {
    const casillas = listaTareas.querySelectorAll("input:checked");
    return [...casillas].map(function (casilla) {
        return Number(casilla.id.replace("tarea-", ""));
    });
}

// Finaliza las marcadas. Las que ya están finalizadas se dejan como están.
function finalizarMarcadas() {
    const ids = idsMarcados();
    borrarAvisos();
    if (ids.length === 0) {
        avisoFinalizar.textContent = "Selecciona al menos una tarea";
        return;
    }

    for (const id of ids) {
        const tarea = tareas.find(function (item) {
            return item.id === id;
        });
        if (!tarea || tarea.estado === "finalizada") {
            continue;
        }
        tareas = finalizarTarea(tareas, id);
    }

    guardarTareas();
    actualizarPantalla();
}

// Quita de la lista las tareas marcadas.
function eliminarMarcadas() {
    const ids = idsMarcados();
    borrarAvisos();
    if (ids.length === 0) {
        avisoEliminar.textContent = "Selecciona al menos una tarea";
        return;
    }

    for (const id of ids) {
        tareas = eliminarTarea(tareas, id);
    }

    guardarTareas();
    actualizarPantalla();
}

// Al enviar: no recargar, intentar crear la tarea y, si falla, mostrar el error.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    borrarAvisos();

    try {
        tareas = crearTarea(tareas, leerFormulario());
        formulario.reset();
        guardarTareas();
        actualizarPantalla();
    } catch (error) {
        mostrarError(error.message);
    }
});

document.querySelector("#boton-finalizar").addEventListener("click", finalizarMarcadas);
document.querySelector("#boton-eliminar").addEventListener("click", eliminarMarcadas);

// Al abrir la página, se recuperan las tareas guardadas y se pintan.
tareas = cargarTareas();
actualizarPantalla();
