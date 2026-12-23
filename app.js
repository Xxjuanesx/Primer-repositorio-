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
const botonFiltro = document.querySelector("[aria-controls='filtro-tareas']");
const filtroTareas = document.querySelector("#filtro-tareas");
const listaVacia = document.querySelector("#lista-vacia");
const botonAnadir = document.querySelector("#boton-anadir");
const seccionFormulario = document.querySelector("#seccion-formulario");
const detallesTareas = document.querySelector("#detalles-tareas");
const plantillaDetalle = document.querySelector("#plantilla-detalle");

// Lee los campos del formulario y los deja en el objeto que espera crearTarea.
function leerFormulario() {
    return {
        nombre: document.querySelector("#tareanombre").value,
        fechaInicio: document.querySelector("#fechainicio").value,
        fechaFin: document.querySelector("#fechafin").value,
        detalles: document.querySelector("#detalles").value,
    };
}

// Lee el radio marcado. No modifica las tareas.
function filtroElegido() {
    const marcado = document.querySelector("input[name='casillas']:checked");
    return marcado ? marcado.id : "todas";
}

// Devuelve las tareas que toca dibujar, sin cambiar el array original.
function tareasVisibles() {
    const filtro = filtroElegido();
    if (filtro === "pendientes") {
        return tareas.filter(function (tarea) {
            return tarea.estado === "pendiente";
        });
    }
    if (filtro === "finalizadas") {
        return tareas.filter(function (tarea) {
            return tarea.estado === "finalizada";
        });
    }
    return tareas;
}

// Dibuja una fila por cada tarea visible, copiando la plantilla del HTML.
function pintarLista() {
    const visibles = tareasVisibles();
    listaTareas.replaceChildren();
    listaVacia.hidden = visibles.length > 0;

    for (const tarea of visibles) {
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

    pintarDetalles();
}

// Pasa una fecha AAAA-MM-DD a dd/mm/aaaa.
function fechaVisible(fecha) {
    const partes = fecha.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// Muestra los datos de las tareas marcadas, en el mismo orden que la lista.
function pintarDetalles() {
    const ids = idsMarcados();
    detallesTareas.replaceChildren();

    if (ids.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "Selecciona una tarea para ver sus detalles";
        detallesTareas.appendChild(aviso);
        return;
    }

    for (const id of ids) {
        const tarea = tareas.find(function (item) {
            return item.id === id;
        });
        if (!tarea) {
            continue;
        }

        const bloque = plantillaDetalle.content.cloneNode(true);
        const campos = bloque.querySelectorAll("dd");
        bloque.querySelector("h3").textContent = tarea.nombre;
        campos[0].textContent = tarea.estado === "finalizada" ? "Finalizada" : "Pendiente";
        campos[1].textContent = fechaVisible(tarea.fechaInicio);
        campos[2].textContent = fechaVisible(tarea.fechaFin);
        campos[3].textContent = tarea.detalles ? tarea.detalles : "Sin detalles";
        detallesTareas.appendChild(bloque);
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

// Muestra u oculta el formulario. Al abrirlo, el foco va al nombre.
function mostrarFormulario(abierto) {
    seccionFormulario.hidden = !abierto;
    botonAnadir.setAttribute("aria-expanded", String(abierto));
    if (abierto) {
        document.querySelector("#tareanombre").focus();
    }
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
        mostrarFormulario(false);
    } catch (error) {
        mostrarError(error.message);
    }
});

document.querySelector("#boton-finalizar").addEventListener("click", finalizarMarcadas);
document.querySelector("#boton-eliminar").addEventListener("click", eliminarMarcadas);

// El botón Añadir muestra y oculta el formulario.
botonAnadir.addEventListener("click", function () {
    mostrarFormulario(seccionFormulario.hidden);
});

// El botón Filtro muestra y oculta los radios. El radio marcado no se cambia.
botonFiltro.addEventListener("click", function () {
    filtroTareas.hidden = !filtroTareas.hidden;
    botonFiltro.setAttribute("aria-expanded", String(!filtroTareas.hidden));
});

filtroTareas.addEventListener("change", pintarLista);
listaTareas.addEventListener("change", pintarDetalles);

// Al abrir la página, se recuperan las tareas guardadas y se pintan.
tareas = cargarTareas();
actualizarPantalla();
