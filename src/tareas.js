/**
 * Una tarea guardada.
 * @typedef {Object} Tarea
 * @property {number} id Identificador único dentro de la lista.
 * @property {string} nombre Nombre de la tarea, sin espacios al principio ni al final.
 * @property {string} fechaInicio Fecha de inicio, texto con formato AAAA-MM-DD.
 * @property {string} fechaFin Fecha de fin, texto con formato AAAA-MM-DD.
 * @property {string} detalles Texto libre, como máximo 500 caracteres.
 * @property {"pendiente" | "finalizada"} estado Estado de la tarea.
 */

/**
 * Crea una tarea pendiente y devuelve un array nuevo, sin modificar el original.
 * @param {Tarea[]} tareas Tareas que ya existen.
 * @param {{ nombre?: string, fechaInicio?: string, fechaFin?: string, detalles?: string }} [datos] Datos de la tarea nueva. Si no llega, se usa un objeto vacío.
 * @returns {Tarea[]} La lista anterior más la tarea nueva.
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 * @throws {Error} Si el nombre falta, no es texto o queda vacío al recortar espacios: "El nombre de la tarea es obligatorio y no puede estar vacío."
 * @throws {Error} Si la fecha de inicio no es una fecha real AAAA-MM-DD: "La fecha de inicio debe ser una fecha real con formato AAAA-MM-DD."
 * @throws {Error} Si falta la fecha de fin: "La fecha de fin es obligatoria."
 * @throws {Error} Si la fecha de fin no es una fecha real AAAA-MM-DD: "La fecha de fin debe ser una fecha real con formato AAAA-MM-DD."
 * @throws {Error} Si la fecha de fin es anterior a la de inicio: "La fecha de fin no puede ser anterior a la fecha de inicio."
 * @throws {Error} Si los detalles no son texto o superan 500 caracteres: "Los detalles no pueden superar los 500 caracteres."
 */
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

/**
 * Cuenta las tareas y el porcentaje de finalizadas, redondeado al entero más cercano.
 * @param {Tarea[]} tareas Lista de tareas. Puede estar vacía.
 * @returns {{ total: number, pendientes: number, finalizadas: number, porcentaje: number }} Total, pendientes, finalizadas y porcentaje de finalizadas. Si no hay tareas, los cuatro valores son 0.
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 */
function calcularEstadisticas(tareas) {
  comprobarLista(tareas);
  const total = tareas.length;
  const pendientes = tareas.filter((tarea) => tarea.estado === "pendiente").length;
  const finalizadas = tareas.filter((tarea) => tarea.estado === "finalizada").length;
  const porcentaje = total === 0 ? 0 : Math.round((finalizadas * 100) / total);

  return { total, pendientes, finalizadas, porcentaje };
}

/**
 * Devuelve un array nuevo con esa tarea en estado "finalizada". Primero comprueba el id y después el estado.
 * @param {Tarea[]} tareas Lista de tareas.
 * @param {number} id Id de la tarea que se quiere finalizar.
 * @returns {Tarea[]} Copia de la lista, con esa tarea finalizada.
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 * @throws {Error} Si el id no existe: "No se puede modificar una tarea que no existe."
 * @throws {Error} Si la tarea ya está finalizada: "No se puede finalizar una tarea ya finalizada."
 */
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

/**
 * Devuelve un array nuevo con esa tarea en estado "pendiente". Primero comprueba el id y después el estado.
 * @param {Tarea[]} tareas Lista de tareas.
 * @param {number} id Id de la tarea que se quiere devolver a pendiente.
 * @returns {Tarea[]} Copia de la lista, con esa tarea pendiente.
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 * @throws {Error} Si el id no existe: "No se puede modificar una tarea que no existe."
 * @throws {Error} Si la tarea no está finalizada: "No se puede devolver a pendiente una tarea que no está finalizada. Se debe usar la opción finalizar."
 */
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

/**
 * Devuelve un array nuevo sin la tarea de ese id.
 * @param {Tarea[]} tareas Lista de tareas.
 * @param {number} id Id de la tarea que se quiere eliminar.
 * @returns {Tarea[]} Copia de la lista, sin esa tarea.
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 * @throws {Error} Si el id no existe: "No se puede eliminar una tarea que no existe."
 */
function eliminarTarea(tareas, id) {
  comprobarLista(tareas);
  const tarea = buscarTarea(tareas, id);
  if (!tarea) {
    throw new Error("No se puede eliminar una tarea que no existe.");
  }

  return tareas.filter((item) => item.id !== id);
}

/**
 * Comprueba que la lista de tareas sea un array.
 * @param {Tarea[]} tareas Valor que debería ser la lista de tareas.
 * @returns {void}
 * @throws {Error} Si `tareas` no es un array: "Las tareas tienen que ser una lista."
 */
function comprobarLista(tareas) {
  if (!Array.isArray(tareas)) {
    throw new Error("Las tareas tienen que ser una lista.");
  }
}

/**
 * Busca una tarea por id. Si no existe, devuelve undefined y no lanza error.
 * @param {Tarea[]} tareas Lista de tareas.
 * @param {number} id Id de la tarea buscada.
 * @returns {Tarea | undefined} La tarea encontrada, o undefined si no está.
 */
function buscarTarea(tareas, id) {
  return tareas.find((item) => item.id === id);
}

/**
 * Devuelve la fecha de hoy en hora local, como texto AAAA-MM-DD.
 * @returns {string} La fecha de hoy.
 */
function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

/**
 * Comprueba que un texto sea una fecha real con formato AAAA-MM-DD.
 * @param {string} texto Texto que se quiere comprobar.
 * @returns {boolean} true si el día, el mes y el año existen; false si el formato o la fecha no valen.
 */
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
