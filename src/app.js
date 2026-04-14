/**
 * Portal de Notas — Lógica de accesibilidad
 *
 * Consideraciones implementadas:
 * - E: Validación de formulario con errores descriptivos y aria-invalid
 * - A: Gestión de foco después de acciones
 * - F: El skip-link ya está en HTML; aquí movemos foco al main al cargar
 */

/* ── Datos de ejemplo por asignatura ── */
const DATOS_NOTAS = {
  "ing-web": [
    { corte: "1er Corte (30%)", actividad: "Quiz de HTML semántico",  porcentaje: 10, nota: 4.5 },
    { corte: "1er Corte (30%)", actividad: "Taller CSS Grid",          porcentaje: 10, nota: 3.8 },
    { corte: "1er Corte (30%)", actividad: "Parcial 1",                porcentaje: 10, nota: 4.0 },
    { corte: "2do Corte (30%)", actividad: "Trabajo accesibilidad A11Y",porcentaje: 15, nota: 4.7 },
    { corte: "2do Corte (30%)", actividad: "Parcial 2",                porcentaje: 15, nota: 3.5 },
    { corte: "3er Corte (40%)", actividad: "Proyecto final",           porcentaje: 25, nota: 4.2 },
    { corte: "3er Corte (40%)", actividad: "Sustentación",             porcentaje: 15, nota: 4.0 },
  ],
  "bd": [
    { corte: "1er Corte (30%)", actividad: "Taller modelado ER",       porcentaje: 15, nota: 3.9 },
    { corte: "1er Corte (30%)", actividad: "Parcial 1",                porcentaje: 15, nota: 3.2 },
    { corte: "2do Corte (30%)", actividad: "Consultas SQL",            porcentaje: 15, nota: 4.1 },
    { corte: "2do Corte (30%)", actividad: "Parcial 2",                porcentaje: 15, nota: 2.8 },
    { corte: "3er Corte (40%)", actividad: "Proyecto BD",              porcentaje: 25, nota: 3.7 },
    { corte: "3er Corte (40%)", actividad: "Exposición",               porcentaje: 15, nota: 3.5 },
  ],
  "poo": [
    { corte: "1er Corte (30%)", actividad: "Taller clases y objetos",  porcentaje: 15, nota: 4.8 },
    { corte: "1er Corte (30%)", actividad: "Parcial 1",                porcentaje: 15, nota: 4.5 },
    { corte: "2do Corte (30%)", actividad: "Patrones de diseño",       porcentaje: 15, nota: 4.3 },
    { corte: "2do Corte (30%)", actividad: "Parcial 2",                porcentaje: 15, nota: 4.0 },
    { corte: "3er Corte (40%)", actividad: "Proyecto final POO",       porcentaje: 25, nota: 4.6 },
    { corte: "3er Corte (40%)", actividad: "Sustentación",             porcentaje: 15, nota: 4.4 },
  ],
  "arq-soft": [
    { corte: "1er Corte (30%)", actividad: "Análisis de requisitos",   porcentaje: 15, nota: 3.5 },
    { corte: "1er Corte (30%)", actividad: "Parcial 1",                porcentaje: 15, nota: 2.4 },
    { corte: "2do Corte (30%)", actividad: "Diseño arquitectónico",    porcentaje: 15, nota: 3.0 },
    { corte: "2do Corte (30%)", actividad: "Parcial 2",                porcentaje: 15, nota: 2.6 },
    { corte: "3er Corte (40%)", actividad: "Proyecto integrador",      porcentaje: 25, nota: 3.2 },
    { corte: "3er Corte (40%)", actividad: "Defensa",                  porcentaje: 15, nota: 2.9 },
  ],
};

/**
 * Determina el estado de una nota
 * @param {number} nota
 * @returns {{ etiqueta: string, clase: string }}
 */
function obtenerEstado(nota) {
  if (nota >= 3.0) return { etiqueta: "Aprobado",   clase: "badge--aprobado" };
  if (nota >= 2.5) return { etiqueta: "En riesgo",  clase: "badge--en-riesgo" };
  return              { etiqueta: "Reprobado",  clase: "badge--reprobado" };
}

/**
 * Renderiza las filas de la tabla de notas
 * @param {Array} filas
 */
function renderizarTabla(filas) {
  const tbody = document.getElementById("tabla-cuerpo");
  tbody.innerHTML = "";

  filas.forEach((fila) => {
    const { etiqueta, clase } = obtenerEstado(fila.nota);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fila.corte}</td>
      <td>${fila.actividad}</td>
      <td>${fila.porcentaje} %</td>
      <td><strong>${fila.nota.toFixed(1)}</strong></td>
      <td><span class="badge ${clase}" aria-label="Estado: ${etiqueta}">${etiqueta}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

/**
 * Calcula el promedio ponderado final
 * @param {Array} filas
 * @returns {number}
 */
function calcularPromedio(filas) {
  const totalPonderado = filas.reduce(
    (acc, fila) => acc + (fila.nota * fila.porcentaje) / 100,
    0
  );
  return Math.round(totalPonderado * 100) / 100;
}

/**
 * Muestra u oculta un mensaje de error en un campo
 * Consideración E: errores descriptivos con aria-invalid
 */
function mostrarError(selectId, errorId, mostrar) {
  const select = document.getElementById(selectId);
  const error  = document.getElementById(errorId);

  error.hidden = !mostrar;
  select.setAttribute("aria-invalid", mostrar ? "true" : "false");
}

/* ── Lógica principal ── */
document.addEventListener("DOMContentLoaded", () => {
  const form            = document.getElementById("form-filtro");
  const seccionResultados = document.getElementById("seccion-resultados");
  const promedioEl      = document.getElementById("promedio-final");
  const estadoFinalEl   = document.getElementById("estado-final");
  const alertaEl        = document.getElementById("alerta-estado");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const periodo    = document.getElementById("periodo").value;
    const asignatura = document.getElementById("asignatura").value;

    /* Consideración E: Validación con mensajes de error descriptivos */
    let hayError = false;

    if (!periodo) {
      mostrarError("periodo", "periodo-error", true);
      hayError = true;
    } else {
      mostrarError("periodo", "periodo-error", false);
    }

    if (!asignatura) {
      mostrarError("asignatura", "asignatura-error", true);
      hayError = true;
    } else {
      mostrarError("asignatura", "asignatura-error", false);
    }

    /* Si hay errores, mueve el foco al primer campo inválido (Consideración A) */
    if (hayError) {
      const primerError = form.querySelector("[aria-invalid='true']");
      if (primerError) primerError.focus();
      return;
    }

    /* ── Renderizar resultados ── */
    const filas = DATOS_NOTAS[asignatura] || [];
    renderizarTabla(filas);

    const promedio = calcularPromedio(filas);
    const { etiqueta, clase } = obtenerEstado(promedio);

    promedioEl.textContent = promedio.toFixed(2);
    promedioEl.setAttribute("aria-label", `Promedio final: ${promedio.toFixed(2)}`);

    estadoFinalEl.innerHTML = `<span class="badge ${clase}" aria-label="Estado final: ${etiqueta}">${etiqueta}</span>`;

    /* Alerta de estado accesible — aria-live="polite" la anuncia al lector de pantalla */
    alertaEl.hidden    = false;
    alertaEl.className = `alerta alerta--${promedio >= 3.0 ? "aprobado" : "reprobado"}`;
    alertaEl.textContent = promedio >= 3.0
      ? `Tu promedio ponderado es ${promedio.toFixed(2)}. ¡Asignatura aprobada!`
      : `Tu promedio ponderado es ${promedio.toFixed(2)}. Asignatura reprobada.`;

    /* Mostrar sección */
    seccionResultados.hidden = false;

    /* Consideración A: Mover el foco a los resultados para usuarios de teclado */
    seccionResultados.setAttribute("tabindex", "-1");
    seccionResultados.focus();
  });

  /* Limpiar errores en tiempo real al cambiar valores */
  ["periodo", "asignatura"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      mostrarError(id, `${id}-error`, false);
    });
  });
});
