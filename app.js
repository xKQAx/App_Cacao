/**
 * Controlador de la interfaz y del flujo de juego.
 * Orquesta mapa, estudio, quiz y recompensas usando catálogo + Progreso.
 */
const App = (() => {
  const pantallas = {
    inicio: document.getElementById("pantalla-inicio"),
    modulos: document.getElementById("pantalla-modulos"),
    contenido: document.getElementById("pantalla-contenido"),
    pregunta: document.getElementById("pantalla-pregunta"),
    moduloCompleto: document.getElementById("pantalla-modulo-completo"),
    final: document.getElementById("pantalla-final")
  };

  const ui = {
    barraApp: document.getElementById("barra-app"),
    barraProgreso: document.getElementById("barra-progreso"),
    barraLlena: document.getElementById("barra-progreso-lleno"),
    etiquetaProgreso: document.getElementById("etiqueta-progreso"),
    puntosValor: document.getElementById("puntos-valor"),
    mapaViaje: document.getElementById("mapa-viaje"),
    notaProgreso: document.getElementById("nota-progreso"),
    imgModulo: document.getElementById("img-modulo"),
    chipModulo: document.getElementById("chip-modulo"),
    tituloContenido: document.getElementById("titulo-contenido"),
    introModulo: document.getElementById("intro-modulo"),
    datoClave: document.getElementById("dato-clave"),
    hojaProceso: document.getElementById("hoja-proceso"),
    fichasEstudio: document.getElementById("fichas-estudio"),
    progresoFichas: document.getElementById("progreso-fichas"),
    btnIniciarPreguntas: document.getElementById("btn-iniciar-preguntas"),
    contadorPregunta: document.getElementById("contador-pregunta"),
    marcadorCombo: document.getElementById("marcador-combo"),
    comboValor: document.getElementById("combo-valor"),
    textoPregunta: document.getElementById("texto-pregunta"),
    opciones: document.getElementById("opciones"),
    retroalimentacion: document.getElementById("retroalimentacion"),
    btnComprobar: document.getElementById("btn-comprobar"),
    btnReintentar: document.getElementById("btn-reintentar"),
    btnSiguiente: document.getElementById("btn-siguiente"),
    tituloModuloCompleto: document.getElementById("titulo-modulo-completo"),
    resumenModulo: document.getElementById("resumen-modulo"),
    listaLogrosNuevos: document.getElementById("lista-logros-nuevos"),
    selloModulo: document.getElementById("sello-modulo"),
    textoFinal: document.getElementById("texto-final"),
    nombreCertificado: document.getElementById("nombre-certificado"),
    nombreImpreso: document.getElementById("nombre-impreso"),
    avisoNombre: document.getElementById("aviso-nombre"),
    certificadoFecha: document.getElementById("certificado-fecha"),
    certificadoNivel: document.getElementById("certificado-nivel"),
    certificadoPuntos: document.getElementById("certificado-puntos"),
    certificadoSellos: document.getElementById("certificado-sellos"),
    certificadoModulos: document.getElementById("certificado-modulos"),
    certificadoLogros: document.getElementById("certificado-logros"),
    toast: document.getElementById("toast-recompensa"),
    toastTexto: document.getElementById("toast-recompensa-texto"),
    modalReinicio: document.getElementById("modal-reinicio"),
    modalOnboarding: document.getElementById("modal-onboarding"),
    modalGlosario: document.getElementById("modal-glosario"),
    glosarioLista: document.getElementById("glosario-lista"),
    glosarioDetalle: document.getElementById("glosario-detalle"),
    glosarioTermino: document.getElementById("glosario-termino"),
    glosarioDefinicion: document.getElementById("glosario-definicion"),
    tituloGlosario: document.getElementById("titulo-glosario")
  };

  const sesion = {
    moduloId: null,
    indicePregunta: 0,
    seleccion: null,
    puntosRonda: 0,
    yaCompletado: false,
    quizActivo: false,
    fallos: {},
    resueltas: {},
    ordenActual: null,
    racha: 0,
    comboRonda: 0
  };

  let modalAbierto = null;
  let focoAnterior = null;
  let toastTimer = null;

  function prefiereMenosMovimiento() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function mostrarPantalla(nombre) {
    Object.values(pantallas).forEach((seccion) => {
      seccion.hidden = true;
    });
    pantallas[nombre].hidden = false;
    ui.barraApp.hidden = nombre === "inicio";
    window.scrollTo({
      top: 0,
      behavior: prefiereMenosMovimiento() ? "auto" : "smooth"
    });
    const titulo = pantallas[nombre].querySelector("h1, h2");
    if (titulo) {
      titulo.focus({ preventScroll: true });
    }
  }

  function elementosFoco(modal) {
    const caja = modal.querySelector(".modal__caja");
    return [...caja.querySelectorAll("button, input, [href], select, textarea, [tabindex]:not([tabindex='-1'])")].filter((el) => {
      return !el.disabled && !el.hidden && !el.closest("[hidden]");
    });
  }

  function abrirModal(modal, focoInicial) {
    focoAnterior = document.activeElement;
    modal.hidden = false;
    modalAbierto = modal;
    const destino = focoInicial || elementosFoco(modal)[0];
    if (destino) {
      destino.focus();
    }
  }

  function cerrarModal(modal) {
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    if (modalAbierto === modal) {
      modalAbierto = null;
    }
    if (focoAnterior && typeof focoAnterior.focus === "function") {
      focoAnterior.focus();
    }
    focoAnterior = null;
  }

  function atraparFoco(evento) {
    if (!modalAbierto || evento.key !== "Tab") {
      return;
    }
    const lista = elementosFoco(modalAbierto);
    if (!lista.length) {
      evento.preventDefault();
      return;
    }
    const primero = lista[0];
    const ultimo = lista[lista.length - 1];
    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  }

  function celebrar(texto) {
    ui.toastTexto.textContent = texto;
    ui.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      ui.toast.hidden = true;
    }, 2200);
  }

  function puntosRondaVisibles() {
    if (sesion.quizActivo) {
      return sesion.puntosRonda;
    }
    const ronda = Progreso.ronda();
    return ronda ? ronda.puntosRonda : 0;
  }

  function actualizarMarcadores() {
    const extra = puntosRondaVisibles();
    const xpVisible = Progreso.xp() + extra;
    const nivel = nivelDesdeXp(xpVisible);
    const porcentaje = progresoNivel(xpVisible);
    ui.puntosValor.textContent = String(Progreso.puntuacion() + extra);
    ui.etiquetaProgreso.textContent = `Nivel ${nivel.nivel} · ${nivel.titulo}`;
    ui.barraLlena.style.width = `${porcentaje}%`;
    ui.barraProgreso.setAttribute("aria-valuenow", String(porcentaje));
    ui.barraProgreso.setAttribute("aria-valuetext", `${xpVisible} XP, nivel ${nivel.nivel} ${nivel.titulo}`);
  }

  function actualizarCombo() {
    const n = sesion.racha;
    ui.marcadorCombo.hidden = n < 2;
    ui.comboValor.textContent = String(n);
    ui.marcadorCombo.classList.toggle("combo--fuego", n >= COMBO_UMBRAL);
  }

  function estadoModulo(id) {
    const ronda = Progreso.ronda();
    const enCurso = ronda && ronda.moduloId === id;
    if (Progreso.estaCompletado(id)) {
      return enCurso ? "curso-completada" : "completada";
    }
    if (!Progreso.estaDesbloqueado(id)) {
      return "bloqueada";
    }
    return enCurso ? "curso" : "disponible";
  }

  function etiquetaEstado(estado) {
    if (estado === "completada") {
      return "Completada";
    }
    if (estado === "curso-completada") {
      return "Repaso en curso";
    }
    if (estado === "curso") {
      return "Quiz a medias";
    }
    if (estado === "disponible") {
      return "Disponible";
    }
    return "Bloqueada";
  }

  function claseTarjeta(estado) {
    if (estado === "completada" || estado === "curso-completada") {
      return "completada";
    }
    if (estado === "bloqueada") {
      return "bloqueada";
    }
    if (estado === "curso") {
      return "curso";
    }
    return "disponible";
  }

  function renderMapa() {
    ui.mapaViaje.replaceChildren();

    MODULOS.forEach((modulo) => {
      const estado = estadoModulo(modulo.id);
      const item = document.createElement("li");
      item.className = "mapa-viaje__estacion";

      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = `mapa-viaje__boton mapa-viaje__boton--${claseTarjeta(estado)}`;
      boton.disabled = estado === "bloqueada";
      boton.dataset.moduloId = String(modulo.id);
      if (estado === "bloqueada") {
        boton.title = "Completa la estación anterior para desbloquearla";
      }

      const nodo = document.createElement("span");
      nodo.className = "mapa-viaje__nodo";
      nodo.textContent = claseTarjeta(estado) === "completada" ? "✓" : String(modulo.id);

      const cuerpo = document.createElement("div");
      const titulo = document.createElement("p");
      titulo.className = "mapa-viaje__titulo";
      titulo.textContent = modulo.titulo;

      const resumen = document.createElement("p");
      resumen.className = "mapa-viaje__resumen";
      resumen.textContent = modulo.resumen;

      const meta = document.createElement("div");
      meta.className = "mapa-viaje__meta";
      const chip = document.createElement("span");
      chip.className = "tarjeta-modulo__estado";
      chip.textContent = etiquetaEstado(estado);

      const sello = obtenerSello(modulo.id);
      const chipSello = document.createElement("span");
      const obtenido = Progreso.tieneSello(modulo.id);
      chipSello.className = obtenido ? "sello-mini" : "sello-mini sello-mini--hueco";
      chipSello.textContent = obtenido ? sello.nombre : "Sello por recoger";

      meta.append(chip, chipSello);
      cuerpo.append(titulo, resumen, meta);
      boton.append(nodo, cuerpo);
      item.append(boton);
      ui.mapaViaje.append(item);
    });
  }

  function renderNotaInicio() {
    const botonInicio = document.getElementById("btn-comenzar");
    const completados = Progreso.completados().length;
    const nivel = nivelDesdeXp(Progreso.xp());

    if (Progreso.viajeCompletado(MODULOS.length)) {
      botonInicio.textContent = "Ver mi insignia";
      ui.notaProgreso.hidden = false;
      ui.notaProgreso.textContent = `Viaje completo. Nivel ${nivel.nivel} · ${nivel.titulo}. ${Progreso.puntuacion()} puntos.`;
      return;
    }

    if (completados === 0 && !Progreso.ronda()) {
      botonInicio.textContent = "Comenzar";
      ui.notaProgreso.hidden = true;
      return;
    }

    botonInicio.textContent = "Continuar el viaje";
    ui.notaProgreso.hidden = false;
    const extra = Progreso.ronda() ? " Hay un quiz a medias." : "";
    ui.notaProgreso.textContent = `${completados} de ${MODULOS.length} estaciones · Nivel ${nivel.nivel} · ${Progreso.puntuacion()} pts.${extra}`;
  }

  function nodosConGlosario(texto, idsUsados) {
    const candidatos = [];
    GLOSARIO.forEach((entrada) => {
      if (idsUsados.has(entrada.id)) {
        return;
      }
      [entrada.termino, ...(entrada.aliases || [])].forEach((nombre) => {
        candidatos.push({ id: entrada.id, nombre });
      });
    });
    candidatos.sort((a, b) => b.nombre.length - a.nombre.length);

    if (!candidatos.length) {
      return [document.createTextNode(texto)];
    }

    const escaped = candidatos.map((item) => item.nombre.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const nodos = [];

    texto.split(regex).forEach((parte) => {
      if (!parte) {
        return;
      }
      const hallado = candidatos.find((item) => item.nombre.toLowerCase() === parte.toLowerCase() && !idsUsados.has(item.id));
      if (hallado) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "termino-glosario";
        boton.dataset.terminoId = hallado.id;
        boton.textContent = parte;
        nodos.push(boton);
        idsUsados.add(hallado.id);
      } else {
        nodos.push(document.createTextNode(parte));
      }
    });

    return nodos;
  }

  function actualizarProgresoFichas(id) {
    const estudio = obtenerEstudio(id);
    if (!estudio) {
      return;
    }
    const vistas = Progreso.fichasVistas(id).length;
    const total = estudio.fichas.length;
    const hecho = Progreso.practicaHecha(id);
    ui.progresoFichas.textContent = hecho
      ? `Fichas volteadas: ${total} de ${total}. Ya sumaste el XP de estudio.`
      : `Fichas volteadas: ${vistas} de ${total}.`;
  }

  function comprobarPractica(id) {
    const estudio = obtenerEstudio(id);
    if (!estudio || Progreso.fichasVistas(id).length < estudio.fichas.length) {
      return;
    }
    if (!Progreso.registrarPractica(id)) {
      return;
    }
    const nivelAntes = nivelDesdeXp(Progreso.xp());
    Progreso.sumarXp(XP_PRACTICA_FICHAS);
    celebrar(`+${XP_PRACTICA_FICHAS} XP de estudio`);
    const nivelDespues = nivelDesdeXp(Progreso.xp());
    if (nivelDespues.nivel > nivelAntes.nivel) {
      window.setTimeout(() => {
        celebrar(`¡Nivel ${nivelDespues.nivel}! ${nivelDespues.titulo}`);
      }, 900);
    }
    actualizarMarcadores();
    Progreso.sincronizarLogros(LOGROS);
    actualizarProgresoFichas(id);
  }

  function voltearFicha(id, indice, ficha) {
    const quedaVolteada = !ficha.classList.contains("is-volteada");
    ficha.classList.toggle("is-volteada", quedaVolteada);
    ficha.setAttribute("aria-pressed", quedaVolteada ? "true" : "false");
    if (quedaVolteada) {
      Progreso.marcarFichaVista(id, indice);
      comprobarPractica(id);
    }
    actualizarProgresoFichas(id);
  }

  function renderFichas(modulo) {
    const estudio = obtenerEstudio(modulo.id);
    ui.fichasEstudio.replaceChildren();
    const vistas = new Set(Progreso.fichasVistas(modulo.id));
    const idsUsados = new Set();

    estudio.fichas.forEach((fichaDatos, indice) => {
      const ficha = document.createElement("div");
      ficha.className = "ficha";
      ficha.tabIndex = 0;
      ficha.setAttribute("role", "button");
      ficha.setAttribute("aria-pressed", vistas.has(indice) ? "true" : "false");
      if (vistas.has(indice)) {
        ficha.classList.add("is-volteada");
      }

      const frente = document.createElement("div");
      frente.className = "ficha__cara ficha__cara--frente";
      const etiquetaFrente = document.createElement("p");
      etiquetaFrente.className = "ficha__etiqueta";
      etiquetaFrente.textContent = "Concepto · toca para voltear";
      const titulo = document.createElement("strong");
      titulo.textContent = fichaDatos.frente;
      frente.append(etiquetaFrente, titulo);

      const dorso = document.createElement("div");
      dorso.className = "ficha__cara ficha__cara--dorso";
      const etiquetaDorso = document.createElement("p");
      etiquetaDorso.className = "ficha__etiqueta";
      etiquetaDorso.textContent = "Explicación";
      const texto = document.createElement("p");
      texto.append(...nodosConGlosario(fichaDatos.dorso, idsUsados));
      dorso.append(etiquetaDorso, texto);
      if (fichaDatos.terminoId) {
        const glosa = document.createElement("p");
        glosa.className = "ficha__glosa";
        const entrada = obtenerTerminoGlosario(fichaDatos.terminoId);
        glosa.textContent = entrada ? `Glosario: ${entrada.termino}` : "";
        dorso.append(glosa);
      }

      ficha.append(frente, dorso);
      const intentarVoltear = (evento) => {
        if (evento.target.closest(".termino-glosario")) {
          return;
        }
        voltearFicha(modulo.id, indice, ficha);
      };
      ficha.addEventListener("click", intentarVoltear);
      ficha.addEventListener("keydown", (evento) => {
        if (evento.key !== "Enter" && evento.key !== " ") {
          return;
        }
        evento.preventDefault();
        intentarVoltear(evento);
      });
      ui.fichasEstudio.append(ficha);
    });
  }

  function renderEstudio(modulo) {
    const estudio = obtenerEstudio(modulo.id);
    ui.imgModulo.src = modulo.imagen;
    ui.imgModulo.alt = modulo.imagenAlt;
    ui.chipModulo.textContent = `Estación ${modulo.id}`;
    ui.tituloContenido.textContent = modulo.titulo;
    ui.introModulo.textContent = modulo.resumen;
    ui.datoClave.replaceChildren(...nodosConGlosario(estudio.datoClave, new Set()));

    ui.hojaProceso.replaceChildren();
    estudio.pasos.forEach((paso, indice) => {
      const item = document.createElement("li");
      const num = document.createElement("span");
      num.className = "hoja-proceso__num";
      num.textContent = String(indice + 1);
      const cuerpo = document.createElement("div");
      const titulo = document.createElement("strong");
      titulo.textContent = paso.titulo;
      const detalle = document.createElement("p");
      detalle.append(...nodosConGlosario(paso.detalle, new Set()));
      cuerpo.append(titulo, detalle);
      item.append(num, cuerpo);
      ui.hojaProceso.append(item);
    });

    renderFichas(modulo);
    actualizarProgresoFichas(modulo.id);
    ui.btnIniciarPreguntas.textContent = sesion.quizActivo
      ? "Continuar el quiz"
      : "Ya estudié, ir a las preguntas";
  }

  function restaurarRondaSiCoincide(id) {
    const ronda = Progreso.ronda();
    if (ronda && ronda.moduloId === id) {
      sesion.indicePregunta = ronda.indicePregunta;
      sesion.puntosRonda = ronda.puntosRonda;
      sesion.fallos = { ...ronda.fallos };
      sesion.resueltas = { ...ronda.resueltas };
      sesion.ordenActual = ronda.ordenActual ? [...ronda.ordenActual] : null;
      sesion.racha = ronda.racha || 0;
      sesion.comboRonda = ronda.comboRonda || 0;
      sesion.quizActivo = true;
      return;
    }
    sesion.indicePregunta = 0;
    sesion.puntosRonda = 0;
    sesion.fallos = {};
    sesion.resueltas = {};
    sesion.ordenActual = null;
    sesion.racha = 0;
    sesion.comboRonda = 0;
    sesion.quizActivo = false;
  }

  function abrirModulo(id) {
    const modulo = obtenerModulo(id);
    if (!modulo || !Progreso.estaDesbloqueado(id)) {
      return;
    }

    sesion.moduloId = id;
    sesion.seleccion = null;
    sesion.yaCompletado = Progreso.estaCompletado(id);
    restaurarRondaSiCoincide(id);
    renderEstudio(modulo);
    actualizarMarcadores();
    mostrarPantalla("contenido");
  }

  function snapshotRonda() {
    return {
      moduloId: sesion.moduloId,
      indicePregunta: sesion.indicePregunta,
      puntosRonda: sesion.puntosRonda,
      fallos: { ...sesion.fallos },
      resueltas: { ...sesion.resueltas },
      ordenActual: sesion.ordenActual ? [...sesion.ordenActual] : null,
      racha: sesion.racha,
      comboRonda: sesion.comboRonda
    };
  }

  function guardarRondaActual() {
    if (!sesion.quizActivo || sesion.moduloId === null) {
      return;
    }
    Progreso.guardarRonda(snapshotRonda());
  }

  function preguntaActual() {
    const modulo = obtenerModulo(sesion.moduloId);
    return modulo.preguntas[sesion.indicePregunta];
  }

  function mostrarBotones({ comprobar, reintentar, siguiente }) {
    ui.btnComprobar.hidden = !comprobar;
    ui.btnReintentar.hidden = !reintentar;
    ui.btnSiguiente.hidden = !siguiente;
  }

  function barajarIndices(longitud) {
    const indices = Array.from({ length: longitud }, (_, i) => i);
    if (longitud < 2) {
      return indices;
    }
    let intentos = 0;
    do {
      for (let i = indices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      intentos += 1;
    } while (indices.every((valor, posicion) => valor === posicion) && intentos < 8);
    return indices;
  }

  function esOrdenCorrecto() {
    return sesion.ordenActual.every((valor, posicion) => valor === posicion);
  }

  function moverItem(desde, hacia) {
    if (hacia < 0 || hacia >= sesion.ordenActual.length) {
      return;
    }
    const copia = [...sesion.ordenActual];
    const [item] = copia.splice(desde, 1);
    copia.splice(hacia, 0, item);
    sesion.ordenActual = copia;
    renderOrdenar(preguntaActual(), false);
    guardarRondaActual();
  }

  function renderOrdenar(pregunta, bloqueado) {
    ui.opciones.replaceChildren();
    ui.opciones.removeAttribute("role");
    ui.opciones.removeAttribute("aria-labelledby");

    const lista = document.createElement("ol");
    lista.className = "lista-ordenar";
    lista.setAttribute("aria-labelledby", "texto-pregunta");
    if (bloqueado) {
      lista.classList.add(esOrdenCorrecto() ? "lista-ordenar--correcta" : "lista-ordenar--incorrecta");
    }

    sesion.ordenActual.forEach((indiceItem, posicion) => {
      const item = document.createElement("li");
      item.className = "lista-ordenar__item";

      const texto = document.createElement("p");
      texto.className = "lista-ordenar__texto";
      texto.textContent = `${posicion + 1}. ${pregunta.items[indiceItem]}`;

      const controles = document.createElement("div");
      controles.className = "lista-ordenar__controles";

      const subir = document.createElement("button");
      subir.type = "button";
      subir.className = "btn-orden";
      subir.textContent = "↑";
      subir.setAttribute("aria-label", `Subir: ${pregunta.items[indiceItem]}`);
      subir.disabled = bloqueado || posicion === 0;
      subir.addEventListener("click", () => moverItem(posicion, posicion - 1));

      const bajar = document.createElement("button");
      bajar.type = "button";
      bajar.className = "btn-orden";
      bajar.textContent = "↓";
      bajar.setAttribute("aria-label", `Bajar: ${pregunta.items[indiceItem]}`);
      bajar.disabled = bloqueado || posicion === sesion.ordenActual.length - 1;
      bajar.addEventListener("click", () => moverItem(posicion, posicion + 1));

      controles.append(subir, bajar);
      item.append(texto, controles);
      lista.append(item);
    });

    ui.opciones.append(lista);
  }

  function renderOpcionesSimple(pregunta) {
    ui.opciones.replaceChildren();
    ui.opciones.setAttribute("role", "radiogroup");
    ui.opciones.setAttribute("aria-labelledby", "texto-pregunta");

    pregunta.opciones.forEach((texto, indice) => {
      const opcion = document.createElement("button");
      opcion.type = "button";
      opcion.className = "opcion";
      opcion.setAttribute("role", "radio");
      opcion.setAttribute("aria-checked", "false");
      opcion.setAttribute("aria-pressed", "false");
      opcion.textContent = texto;
      opcion.dataset.indice = String(indice);
      ui.opciones.append(opcion);
    });
  }

  function siguientePendiente() {
    const total = obtenerModulo(sesion.moduloId).preguntas.length;
    for (let i = 0; i < total; i += 1) {
      if (!sesion.resueltas[i]) {
        return i;
      }
    }
    return -1;
  }

  function renderPregunta() {
    const pendiente = siguientePendiente();
    if (pendiente === -1) {
      completarModuloActual();
      return;
    }

    const modulo = obtenerModulo(sesion.moduloId);
    sesion.indicePregunta = pendiente;
    sesion.seleccion = null;
    sesion.quizActivo = true;

    const pregunta = preguntaActual();
    ui.contadorPregunta.textContent = `Pregunta ${sesion.indicePregunta + 1} de ${modulo.preguntas.length}`;
    ui.textoPregunta.textContent = pregunta.enunciado;
    ui.retroalimentacion.hidden = true;
    mostrarBotones({ comprobar: true, reintentar: false, siguiente: false });
    actualizarCombo();

    if (pregunta.tipo === "ordenar") {
      const mismoLargo = Array.isArray(sesion.ordenActual) && sesion.ordenActual.length === pregunta.items.length;
      if (!mismoLargo) {
        sesion.ordenActual = barajarIndices(pregunta.items.length);
      }
      ui.btnComprobar.disabled = false;
      renderOrdenar(pregunta, false);
    } else {
      sesion.ordenActual = null;
      ui.btnComprobar.disabled = true;
      renderOpcionesSimple(pregunta);
    }

    guardarRondaActual();
  }

  function seleccionarOpcion(boton) {
    if (ui.btnComprobar.hidden) {
      return;
    }
    sesion.seleccion = Number(boton.dataset.indice);
    ui.opciones.querySelectorAll(".opcion").forEach((opcion) => {
      const activa = opcion === boton;
      opcion.classList.toggle("opcion--seleccionada", activa);
      opcion.setAttribute("aria-checked", activa ? "true" : "false");
      opcion.setAttribute("aria-pressed", activa ? "true" : "false");
    });
    ui.btnComprobar.disabled = false;
  }

  function mostrarRetroalimentacion(esCorrecta, pregunta, encabezado) {
    ui.retroalimentacion.hidden = false;
    ui.retroalimentacion.className = `retroalimentacion ${esCorrecta ? "retroalimentacion--exito" : "retroalimentacion--error"}`;
    ui.retroalimentacion.textContent = esCorrecta
      ? `${encabezado} ${pregunta.feedback}`
      : pregunta.feedback;
  }

  function encabezadoAcierto(esPrimerIntento, extraCombo) {
    if (sesion.yaCompletado) {
      return "¡Correcto!";
    }
    let texto = esPrimerIntento ? "¡Correcto! +15 primer intento." : "¡Correcto! +10 puntos.";
    if (extraCombo) {
      texto += ` Racha ×${sesion.racha} +${extraCombo}.`;
    }
    return texto;
  }

  function marcarOpciones(pregunta, esCorrecta) {
    const botones = [...ui.opciones.querySelectorAll(".opcion")];
    botones.forEach((boton) => {
      boton.disabled = true;
      const indice = Number(boton.dataset.indice);
      if (indice === pregunta.correcta) {
        boton.classList.add("opcion--correcta");
      }
      if (!esCorrecta && indice === sesion.seleccion) {
        boton.classList.add("opcion--incorrecta");
      }
    });
  }

  function respuestaEsCorrecta(pregunta) {
    if (pregunta.tipo === "ordenar") {
      return esOrdenCorrecto();
    }
    return sesion.seleccion === pregunta.correcta;
  }

  function comprobarRespuesta() {
    const pregunta = preguntaActual();
    if (pregunta.tipo !== "ordenar" && sesion.seleccion === null) {
      return;
    }

    const esCorrecta = respuestaEsCorrecta(pregunta);
    const clave = String(sesion.indicePregunta);

    if (pregunta.tipo === "ordenar") {
      renderOrdenar(pregunta, true);
    } else {
      marcarOpciones(pregunta, esCorrecta);
    }

    if (esCorrecta) {
      const esPrimerIntento = !sesion.fallos[clave];
      let extraCombo = 0;
      if (!sesion.yaCompletado) {
        sesion.racha += 1;
        Progreso.registrarRacha(sesion.racha);
        extraCombo = bonusCombo(sesion.racha, sesion.comboRonda);
        sesion.comboRonda += extraCombo;
        sesion.puntosRonda += puntosPorRespuesta(esPrimerIntento) + extraCombo;
        if (esPrimerIntento) {
          Progreso.registrarAciertoPrimerIntento();
        }
        actualizarMarcadores();
        if (extraCombo) {
          celebrar(`¡Racha ×${sesion.racha}! +${extraCombo}`);
        }
      }
      sesion.resueltas[clave] = true;
      guardarRondaActual();
      actualizarCombo();
      mostrarRetroalimentacion(true, pregunta, encabezadoAcierto(esPrimerIntento, extraCombo));
      const esUltima = siguientePendiente() === -1;
      ui.btnSiguiente.textContent = esUltima ? "Completar estación" : "Siguiente";
      mostrarBotones({ comprobar: false, reintentar: false, siguiente: true });
      return;
    }

    sesion.racha = 0;
    sesion.fallos[clave] = true;
    guardarRondaActual();
    actualizarCombo();
    mostrarRetroalimentacion(false, pregunta);
    mostrarBotones({ comprobar: false, reintentar: true, siguiente: false });
  }

  function reintentarPregunta() {
    const pregunta = preguntaActual();
    ui.retroalimentacion.hidden = true;
    mostrarBotones({ comprobar: true, reintentar: false, siguiente: false });
    if (pregunta.tipo === "ordenar") {
      ui.btnComprobar.disabled = false;
      renderOrdenar(pregunta, false);
      return;
    }
    sesion.seleccion = null;
    ui.btnComprobar.disabled = true;
    renderOpcionesSimple(pregunta);
  }

  function avanzarPregunta() {
    if (siguientePendiente() === -1) {
      completarModuloActual();
      return;
    }
    sesion.ordenActual = null;
    renderPregunta();
    mostrarPantalla("pregunta");
  }

  function renderLogrosNuevos(nuevos) {
    ui.listaLogrosNuevos.replaceChildren();
    if (!nuevos.length) {
      ui.listaLogrosNuevos.hidden = true;
      return;
    }
    nuevos.forEach((logro) => {
      const item = document.createElement("li");
      const titulo = document.createElement("strong");
      titulo.textContent = logro.titulo;
      const detalle = document.createElement("span");
      detalle.textContent = logro.descripcion;
      item.append(titulo, detalle);
      ui.listaLogrosNuevos.append(item);
    });
    ui.listaLogrosNuevos.hidden = false;
  }

  function mostrarSelloEstacion(modulo) {
    const sello = obtenerSello(modulo.id);
    ui.selloModulo.replaceChildren();
    const imagen = document.createElement("img");
    imagen.src = modulo.imagen;
    imagen.alt = sello ? sello.nombre : modulo.imagenAlt;
    ui.selloModulo.append(imagen);
    ui.selloModulo.hidden = false;
  }

  function completarModuloActual() {
    const modulo = obtenerModulo(sesion.moduloId);
    const eraNuevo = !sesion.yaCompletado;
    const puntosGanados = sesion.puntosRonda;
    const nivelAntes = nivelDesdeXp(Progreso.xp());

    if (eraNuevo) {
      Progreso.sumarPuntos(puntosGanados);
      Progreso.sumarXp(puntosGanados);
      Progreso.completarModulo(modulo.id);
      const selloNuevo = Progreso.otorgarSello(modulo.id);
      if (Progreso.viajeCompletado(MODULOS.length)) {
        Progreso.marcarFechaCompletado();
      }
      const sello = obtenerSello(modulo.id);
      if (selloNuevo && sello) {
        celebrar(`Sello: ${sello.nombre}`);
      }
      const nivelDespues = nivelDesdeXp(Progreso.xp());
      if (nivelDespues.nivel > nivelAntes.nivel) {
        window.setTimeout(() => {
          celebrar(`¡Nivel ${nivelDespues.nivel}! ${nivelDespues.titulo}`);
        }, 1000);
      }
    }

    sesion.puntosRonda = 0;
    sesion.quizActivo = false;
    sesion.racha = 0;
    sesion.comboRonda = 0;
    Progreso.limpiarRonda();
    actualizarMarcadores();

    const nuevos = Progreso.sincronizarLogros(LOGROS);
    mostrarSelloEstacion(modulo);
    ui.tituloModuloCompleto.textContent = `Completaste: ${modulo.titulo}`;
    const nivel = nivelDesdeXp(Progreso.xp());
    if (eraNuevo) {
      ui.resumenModulo.textContent = `Ganaste ${puntosGanados} puntos y XP. Nivel ${nivel.nivel} · ${nivel.titulo}.`;
    } else {
      ui.resumenModulo.textContent = "Repasaste esta estación. Los puntos y el sello ya estaban guardados.";
    }
    renderLogrosNuevos(nuevos);
    mostrarPantalla("moduloCompleto");
  }

  function formatearFecha(iso) {
    const fecha = iso ? new Date(iso) : new Date();
    return fecha.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function renderListaCertificado(contenedor, items) {
    contenedor.replaceChildren();
    items.forEach((entrada) => {
      const item = document.createElement("li");
      const titulo = document.createElement("strong");
      titulo.textContent = entrada.titulo;
      item.append(titulo);
      if (entrada.detalle) {
        const detalle = document.createElement("span");
        detalle.textContent = entrada.detalle;
        item.append(detalle);
      }
      contenedor.append(item);
    });
  }

  function poblarCertificado() {
    const nombre = Progreso.nombre();
    const nivel = nivelDesdeXp(Progreso.xp());
    ui.nombreCertificado.value = nombre;
    ui.nombreImpreso.textContent = nombre;
    ui.avisoNombre.hidden = true;
    ui.textoFinal.textContent = `Completaste las seis estaciones del cacao. Nivel ${nivel.nivel} · ${nivel.titulo}.`;
    ui.certificadoFecha.textContent = `Fecha: ${formatearFecha(Progreso.fechaCompletado())}`;
    ui.certificadoNivel.textContent = `Nivel ${nivel.nivel} · ${nivel.titulo} · ${Progreso.xp()} XP`;
    ui.certificadoPuntos.textContent = `Puntuación: ${Progreso.puntuacion()} / ${puntuacionMaxima()}`;

    ui.certificadoSellos.replaceChildren();
    SELLOS.forEach((sello) => {
      const item = document.createElement("li");
      const modulo = obtenerModulo(sello.id);
      if (Progreso.tieneSello(sello.id)) {
        item.classList.add("is-obtenido");
      }
      const imagen = document.createElement("img");
      imagen.src = modulo.imagen;
      imagen.alt = "";
      const nombreSello = document.createElement("strong");
      nombreSello.textContent = sello.nombre;
      item.append(imagen, nombreSello);
      ui.certificadoSellos.append(item);
    });

    renderListaCertificado(
      ui.certificadoModulos,
      MODULOS.map((modulo) => ({
        titulo: `${modulo.id}. ${modulo.titulo}`,
        detalle: Progreso.estaCompletado(modulo.id) ? "Completado" : "Pendiente"
      }))
    );

    const logros = Progreso.logros()
      .map((id) => obtenerLogro(id))
      .filter(Boolean)
      .map((logro) => ({ titulo: logro.titulo, detalle: logro.descripcion }));
    renderListaCertificado(ui.certificadoLogros, logros);
  }

  function irAPantallaFinal() {
    poblarCertificado();
    actualizarMarcadores();
    mostrarPantalla("final");
  }

  function continuarDespuesDeModulo() {
    if (Progreso.viajeCompletado(MODULOS.length)) {
      irAPantallaFinal();
      return;
    }
    renderMapa();
    mostrarPantalla("modulos");
  }

  function salirDelQuizHacia(destino) {
    guardarRondaActual();
    if (destino === "contenido") {
      abrirModulo(sesion.moduloId);
      return;
    }
    irAModulos();
  }

  function irAModulos() {
    renderMapa();
    actualizarMarcadores();
    mostrarPantalla("modulos");
  }

  function irAlInicioOInsignia() {
    if (Progreso.viajeCompletado(MODULOS.length)) {
      irAPantallaFinal();
      return;
    }
    irAModulos();
  }

  function abrirOnboarding() {
    abrirModal(ui.modalOnboarding, document.getElementById("btn-cerrar-onboarding"));
  }

  function cerrarOnboarding() {
    Progreso.marcarOnboardingVisto();
    cerrarModal(ui.modalOnboarding);
  }

  function mostrarListaGlosario() {
    ui.glosarioLista.hidden = false;
    ui.glosarioDetalle.hidden = true;
    ui.tituloGlosario.textContent = "Glosario del cacao";
    ui.glosarioLista.replaceChildren();
    const lista = document.createElement("ul");
    lista.className = "lista-glosario";
    GLOSARIO.forEach((entrada) => {
      const item = document.createElement("li");
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = entrada.termino;
      boton.addEventListener("click", () => mostrarDetalleGlosario(entrada.id));
      item.append(boton);
      lista.append(item);
    });
    ui.glosarioLista.append(lista);
  }

  function mostrarDetalleGlosario(id) {
    const entrada = obtenerTerminoGlosario(id);
    if (!entrada) {
      return;
    }
    ui.glosarioLista.hidden = true;
    ui.glosarioDetalle.hidden = false;
    ui.tituloGlosario.textContent = "Término del glosario";
    ui.glosarioTermino.textContent = entrada.termino;
    ui.glosarioDefinicion.textContent = entrada.definicion;
    document.getElementById("btn-volver-glosario").focus();
  }

  function abrirGlosario(idTermino) {
    mostrarListaGlosario();
    abrirModal(ui.modalGlosario, document.getElementById("btn-cerrar-glosario"));
    if (idTermino) {
      mostrarDetalleGlosario(idTermino);
    }
  }

  function cerrarGlosario() {
    cerrarModal(ui.modalGlosario);
  }

  function abrirModalReinicio() {
    const cancelar = ui.modalReinicio.querySelector(".modal__acciones [data-cerrar-modal]");
    abrirModal(ui.modalReinicio, cancelar);
  }

  function cerrarModalReinicio() {
    cerrarModal(ui.modalReinicio);
  }

  function reiniciarProgreso() {
    sesion.moduloId = null;
    sesion.indicePregunta = 0;
    sesion.seleccion = null;
    sesion.puntosRonda = 0;
    sesion.yaCompletado = false;
    sesion.quizActivo = false;
    sesion.fallos = {};
    sesion.resueltas = {};
    sesion.ordenActual = null;
    sesion.racha = 0;
    sesion.comboRonda = 0;
    Progreso.reiniciar();
    actualizarMarcadores();
    renderNotaInicio();
    renderMapa();
    cerrarModalReinicio();
    mostrarPantalla("inicio");
  }

  function imprimirCertificado() {
    const nombre = ui.nombreCertificado.value.trim();
    if (!nombre) {
      ui.avisoNombre.hidden = false;
      ui.nombreCertificado.focus();
      return;
    }
    Progreso.guardarNombre(nombre);
    ui.nombreImpreso.textContent = nombre;
    ui.avisoNombre.hidden = true;
    window.print();
  }

  function enlazarEventos() {
    document.getElementById("btn-comenzar").addEventListener("click", irAlInicioOInsignia);
    document.getElementById("btn-como-funciona").addEventListener("click", abrirOnboarding);
    document.getElementById("btn-como-funciona-modulos").addEventListener("click", abrirOnboarding);
    document.getElementById("btn-cerrar-onboarding").addEventListener("click", cerrarOnboarding);
    document.getElementById("btn-inicio").addEventListener("click", () => salirDelQuizHacia("modulos"));
    document.getElementById("btn-volver-modulos").addEventListener("click", irAModulos);
    document.getElementById("btn-volver-contenido").addEventListener("click", () => salirDelQuizHacia("contenido"));
    document.getElementById("btn-iniciar-preguntas").addEventListener("click", () => {
      sesion.quizActivo = true;
      if (!Progreso.ronda() || Progreso.ronda().moduloId !== sesion.moduloId) {
        sesion.indicePregunta = 0;
        sesion.puntosRonda = 0;
        sesion.fallos = {};
        sesion.resueltas = {};
        sesion.ordenActual = null;
        sesion.racha = 0;
        sesion.comboRonda = 0;
      }
      renderPregunta();
      mostrarPantalla("pregunta");
    });
    document.getElementById("btn-comprobar").addEventListener("click", comprobarRespuesta);
    document.getElementById("btn-reintentar").addEventListener("click", reintentarPregunta);
    document.getElementById("btn-siguiente").addEventListener("click", avanzarPregunta);
    document.getElementById("btn-continuar-viaje").addEventListener("click", continuarDespuesDeModulo);
    document.getElementById("btn-ver-modulos-final").addEventListener("click", irAModulos);
    document.getElementById("btn-abrir-reinicio").addEventListener("click", abrirModalReinicio);
    document.getElementById("btn-abrir-reinicio-final").addEventListener("click", abrirModalReinicio);
    document.getElementById("btn-confirmar-reinicio").addEventListener("click", reiniciarProgreso);
    document.getElementById("btn-imprimir").addEventListener("click", imprimirCertificado);
    document.getElementById("btn-abrir-glosario").addEventListener("click", () => abrirGlosario());
    document.getElementById("btn-glosario-contenido").addEventListener("click", () => abrirGlosario());
    document.getElementById("btn-cerrar-glosario").addEventListener("click", cerrarGlosario);
    document.getElementById("btn-volver-glosario").addEventListener("click", () => {
      mostrarListaGlosario();
      document.getElementById("btn-cerrar-glosario").focus();
    });

    ui.nombreCertificado.addEventListener("change", () => {
      Progreso.guardarNombre(ui.nombreCertificado.value);
      ui.nombreImpreso.textContent = Progreso.nombre();
      if (Progreso.nombre()) {
        ui.avisoNombre.hidden = true;
      }
    });

    ui.modalReinicio.querySelectorAll("[data-cerrar-modal]").forEach((elemento) => {
      elemento.addEventListener("click", cerrarModalReinicio);
    });
    ui.modalOnboarding.querySelectorAll("[data-cerrar-onboarding]").forEach((elemento) => {
      elemento.addEventListener("click", cerrarOnboarding);
    });
    ui.modalGlosario.querySelectorAll("[data-cerrar-glosario]").forEach((elemento) => {
      elemento.addEventListener("click", cerrarGlosario);
    });

    ui.mapaViaje.addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-modulo-id]");
      if (!boton || boton.disabled) {
        return;
      }
      abrirModulo(Number(boton.dataset.moduloId));
    });

    pantallas.contenido.addEventListener("click", (evento) => {
      const termino = evento.target.closest(".termino-glosario");
      if (!termino) {
        return;
      }
      evento.stopPropagation();
      abrirGlosario(termino.dataset.terminoId);
    });

    ui.opciones.addEventListener("click", (evento) => {
      const boton = evento.target.closest(".opcion");
      if (!boton || boton.disabled) {
        return;
      }
      seleccionarOpcion(boton);
    });

    document.addEventListener("keydown", (evento) => {
      if (!modalAbierto) {
        return;
      }
      if (evento.key === "Escape") {
        if (modalAbierto === ui.modalOnboarding) {
          cerrarOnboarding();
        } else {
          cerrarModal(modalAbierto);
        }
        return;
      }
      atraparFoco(evento);
    });
  }

  function iniciar() {
    enlazarEventos();
    actualizarMarcadores();
    renderNotaInicio();
    renderMapa();
    mostrarPantalla("inicio");
    if (!Progreso.onboardingVisto()) {
      abrirOnboarding();
    }
  }

  return { iniciar };
})();

document.addEventListener("DOMContentLoaded", () => {
  App.iniciar();
});
