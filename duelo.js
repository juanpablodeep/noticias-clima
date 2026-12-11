// Competencia entre Mamá y Papá: al terminar un juego se avisa al otro por WhatsApp.
// Se guarda solo el primer resultado del día en cada sección ("Jugar de nuevo" no cuenta).

(function () {
  const NOMBRES = { mama: "Mamá", papa: "Papá" };
  const PREFIJO = "canillita-duelo-";
  const memoria = {}; // respaldo si el celular no deja guardar

  function leer(clave) {
    try {
      return JSON.parse(localStorage.getItem(PREFIJO + clave)) ?? memoria[clave] ?? null;
    } catch {
      return memoria[clave] ?? null;
    }
  }

  function guardar(clave, valor) {
    memoria[clave] = valor;
    try {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
    } catch {
      // vale solo para esta visita
    }
  }

  function duracion(ms) {
    const s = Math.max(1, Math.round(ms / 1000));
    if (s >= 3600) return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`;
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
  }

  const claveDe = (seccion) => `${fechaHoyART()}-${seccion}`;

  function textoResultado(r) {
    return `${r.juego}: ${r.detalle}${r.ms ? ` en ${duracion(r.ms)}` : ""}`;
  }

  function dibujar(seccion) {
    const caja = document.getElementById(`duelo-${seccion}`);
    if (!caja) return;
    const r = (leer(claveDe(seccion)) || {}).resultado;
    if (!r) {
      caja.innerHTML = "";
      return;
    }
    const quien = leer("quien");
    if (!NOMBRES[quien]) {
      caja.innerHTML = `
        <div class="duelo">
          <p class="duelo-titulo">¿Quién jugó?</p>
          <button type="button" class="juego-boton" data-quien="mama">Soy Mamá</button>
          <button type="button" class="juego-boton" data-quien="papa">Soy Papá</button>
        </div>`;
      return;
    }
    const otro = quien === "mama" ? "papa" : "mama";
    const link = location.origin + location.pathname;
    const mensaje = `🏆 ${NOMBRES[quien]} ya jugó. ${textoResultado(r)}. ¡Te toca, ${NOMBRES[otro]}! Te estoy esperando 👉 ${link}`;
    caja.innerHTML = `
      <div class="duelo">
        <p class="duelo-titulo">🏆 Tu resultado de hoy</p>
        <p class="duelo-resultado">${textoResultado(r)}</p>
        <a class="duelo-boton" href="https://wa.me/?text=${encodeURIComponent(mensaje)}" target="_blank" rel="noopener">📲 Avisarle a ${NOMBRES[otro]}</a>
        <button type="button" class="duelo-cambiar" data-quien="">No soy ${NOMBRES[quien]}</button>
      </div>`;
  }

  // El reloj arranca con el primer toque en el juego.
  function empezar(seccion) {
    const clave = claveDe(seccion);
    const estado = leer(clave) || {};
    if (!estado.inicio && !estado.resultado) guardar(clave, { ...estado, inicio: Date.now() });
  }

  function terminado(seccion, juego, detalle) {
    const clave = claveDe(seccion);
    const estado = leer(clave) || {};
    if (!estado.resultado) {
      estado.resultado = { juego, detalle, ms: estado.inicio ? Date.now() - estado.inicio : 0 };
      guardar(clave, estado);
    }
    dibujar(seccion);
  }

  function iniciar() {
    try {
      const hoy = PREFIJO + fechaHoyART();
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIJO + "2") && !k.startsWith(hoy))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      // nada que limpiar
    }
    [["hoy", "juego-cuerpo"], ["ln", "juego-ln-cuerpo"]].forEach(([seccion, id]) => {
      const cuerpo = document.getElementById(id);
      if (cuerpo) cuerpo.addEventListener("click", () => empezar(seccion), true);
      const caja = document.getElementById(`duelo-${seccion}`);
      if (caja) {
        caja.addEventListener("click", (e) => {
          const b = e.target.closest("[data-quien]");
          if (!b) return;
          guardar("quien", b.dataset.quien);
          ["hoy", "ln"].forEach(dibujar);
        });
      }
      dibujar(seccion);
    });
  }

  window.Duelo = { terminado };
  document.addEventListener("DOMContentLoaded", iniciar);
})();
