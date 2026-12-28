// Crea una tarea y devuelve un array nuevo. El array original no se modifica.
function crearTarea(tareas, datos) {
  comprobarLista(tareas);
  const entrada = datos ?? {};

  const nombre = typeof entrada.nombre === "string" ? entrada.nombre.trim() : "";
  if (!nombre) {
    throw new Error("El nombre de la tarea es obligatorio y no puede estar vacío.");
  }

  const fechaInicio = entrada.fechaInicio ? entrada.fechaInicio : fechaDeHoy();
  if (!esFecha(fechaInicio)) {
    throw new Error("La fecha de inicio debe ser una fecha real con formato AAAA-MM-DD.");
  }

  const fechaFin = entrada.fechaFin;
  if (!fechaFin) {
    throw new Error("La fecha de fin es obligatoria.");
  }
  if (!esFecha(fechaFin)) {
    throw new Error("La fecha de fin debe ser una fecha real con formato AAAA-MM-DD.");
  }
  if (fechaFin < fechaInicio) {
    throw new Error("La fecha de fin no puede ser anterior a la fecha de inicio.");
  }

  const detalles = entrada.detalles ?? "";
  if (typeof detalles !== "string" || detalles.length > 500) {
    throw new Error("Los detalles no pueden superar los 500 caracteres.");
  }

  const id =
    tareas.reduce((maximo, tarea) => Math.max(maximo, Number(tarea.id) || 0), 0) + 1;

  return [
    ...tareas,
    {
      id,
      nombre,
      fechaInicio,
      fechaFin,
      detalles,
      estado: "pendiente",
    },
  ];
}

// Devuelve total, pendientes, finalizadas y el porcentaje de finalizadas (entero).
function calcularEstadisticas(tareas) {
  comprobarLista(tareas);
  const total = tareas.length;
  const pendientes = tareas.filter((tarea) => tarea.estado === "pendiente").length;
  const finalizadas = tareas.filter((tarea) => tarea.estado === "finalizada").length;
  const porcentaje = total === 0 ? 0 : Math.round((finalizadas * 100) / total);

  return { total, pendientes, finalizadas, porcentaje };
}

// Devuelve un array nuevo con esa tarea en estado "finalizada". Primero el id, luego el estado.
function finalizarTarea(tareas, id) {
  comprobarLista(tareas);
  const tarea = buscarTarea(tareas, id);
  if (!tarea) {
    throw new Error("No se puede modificar una tarea que no existe.");
  }
  if (tarea.estado === "finalizada") {
    throw new Error("No se puede finalizar una tarea ya finalizada.");
  }

  return tareas.map((item) => (item.id === id ? { ...item, estado: "finalizada" } : item));
}

// Devuelve un array nuevo con esa tarea en estado "pendiente". Primero el id, luego el estado.
function devolverEstado(tareas, id) {
  comprobarLista(tareas);
  const tarea = buscarTarea(tareas, id);
  if (!tarea) {
    throw new Error("No se puede modificar una tarea que no existe.");
  }
  if (tarea.estado !== "finalizada") {
    throw new Error(
      "No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar."
    );
  }

  return tareas.map((item) => (item.id === id ? { ...item, estado: "pendiente" } : item));
}

// Devuelve un array nuevo sin la tarea de ese id.
function eliminarTarea(tareas, id) {
  comprobarLista(tareas);
  const tarea = buscarTarea(tareas, id);
  if (!tarea) {
    throw new Error("No se puede eliminar una tarea que no existe.");
  }

  return tareas.filter((item) => item.id !== id);
}

// Lanza un error si la lista de tareas no es un array.
function comprobarLista(tareas) {
  if (!Array.isArray(tareas)) {
    throw new Error("Las tareas tienen que ser una lista.");
  }
}

// Busca una tarea por id. Quien llama decide el mensaje si no existe.
function buscarTarea(tareas, id) {
  return tareas.find((item) => item.id === id);
}

function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function esFecha(texto) {
  if (typeof texto !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return false;
  }

  const [anio, mes, dia] = texto.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { crearTarea, calcularEstadisticas, finalizarTarea, devolverEstado, eliminarTarea };
}
