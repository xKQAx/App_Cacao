/**
 * Persistencia del progreso (SRP).
 * Único escritor de localStorage. Clave v1.1: se migran campos nuevos a 1.2 sin borrar datos.
 */
const Progreso = (() => {
  const CLAVE = "viaje-cacao-progreso-v1.1";
  const VERSION = "1.2";

  function estadoInicial() {
    return {
      version: VERSION,
      puntuacion: 0,
      completados: [],
      onboardingVisto: false,
      nombre: "",
      logros: [],
      aciertosPrimerIntento: 0,
      fechaCompletado: null,
      ronda: null,
      xp: 0,
      rachaMaxima: 0,
      sellos: [],
      practicaHecha: [],
      fichasVistas: {}
    };
  }

  function esRondaValida(ronda) {
    if (ronda === null) {
      return true;
    }
    return (
      ronda &&
      typeof ronda.moduloId === "number" &&
      typeof ronda.indicePregunta === "number" &&
      typeof ronda.puntosRonda === "number" &&
      ronda.fallos &&
      typeof ronda.fallos === "object" &&
      ronda.resueltas &&
      typeof ronda.resueltas === "object" &&
      (ronda.ordenActual === null || Array.isArray(ronda.ordenActual))
    );
  }

  function copiarRonda(ronda) {
    if (!ronda) {
      return null;
    }
    return {
      moduloId: ronda.moduloId,
      indicePregunta: ronda.indicePregunta,
      puntosRonda: ronda.puntosRonda,
      fallos: { ...ronda.fallos },
      resueltas: { ...ronda.resueltas },
      ordenActual: ronda.ordenActual ? [...ronda.ordenActual] : null,
      racha: typeof ronda.racha === "number" ? ronda.racha : 0,
      comboRonda: typeof ronda.comboRonda === "number" ? ronda.comboRonda : 0
    };
  }

  function esBaseValida(datos) {
    return (
      datos &&
      (datos.version === "1.1" || datos.version === "1.2") &&
      typeof datos.puntuacion === "number" &&
      Array.isArray(datos.completados) &&
      typeof datos.onboardingVisto === "boolean" &&
      typeof datos.nombre === "string" &&
      Array.isArray(datos.logros) &&
      typeof datos.aciertosPrimerIntento === "number" &&
      (datos.fechaCompletado === null || typeof datos.fechaCompletado === "string") &&
      esRondaValida(datos.ronda === undefined ? null : datos.ronda)
    );
  }

  function conDefaults(datos) {
    const completados = [...datos.completados];
    const fichas = datos.fichasVistas && typeof datos.fichasVistas === "object" && !Array.isArray(datos.fichasVistas)
      ? { ...datos.fichasVistas }
      : {};
    return {
      version: VERSION,
      puntuacion: datos.puntuacion,
      completados,
      onboardingVisto: datos.onboardingVisto,
      nombre: datos.nombre,
      logros: [...datos.logros],
      aciertosPrimerIntento: datos.aciertosPrimerIntento,
      fechaCompletado: datos.fechaCompletado,
      ronda: copiarRonda(datos.ronda),
      xp: typeof datos.xp === "number" ? datos.xp : datos.puntuacion,
      rachaMaxima: typeof datos.rachaMaxima === "number" ? datos.rachaMaxima : 0,
      sellos: Array.isArray(datos.sellos) ? [...datos.sellos] : [...completados],
      practicaHecha: Array.isArray(datos.practicaHecha) ? [...datos.practicaHecha] : [],
      fichasVistas: fichas
    };
  }

  let debeNormalizar = false;

  function cargar() {
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (!crudo) {
        return estadoInicial();
      }
      const datos = JSON.parse(crudo);
      if (!esBaseValida(datos)) {
        return estadoInicial();
      }
      debeNormalizar = datos.version !== VERSION || typeof datos.xp !== "number";
      return conDefaults(datos);
    } catch (error) {
      return estadoInicial();
    }
  }

  let estado = cargar();

  function persistir() {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  }

  if (debeNormalizar) {
    persistir();
  }

  function snapshot() {
    return {
      puntuacion: estado.puntuacion,
      completados: [...estado.completados],
      logros: [...estado.logros],
      aciertosPrimerIntento: estado.aciertosPrimerIntento,
      nombre: estado.nombre,
      fechaCompletado: estado.fechaCompletado,
      xp: estado.xp,
      rachaMaxima: estado.rachaMaxima,
      sellos: [...estado.sellos],
      practicaHecha: [...estado.practicaHecha]
    };
  }

  function estaCompletado(id) {
    return estado.completados.includes(id);
  }

  function estaDesbloqueado(id) {
    return id === 1 || estaCompletado(id - 1);
  }

  return {
    obtener() {
      return snapshot();
    },
    puntuacion() {
      return estado.puntuacion;
    },
    xp() {
      return estado.xp;
    },
    sumarXp(cantidad) {
      estado.xp += cantidad;
      persistir();
    },
    completados() {
      return [...estado.completados];
    },
    estaCompletado,
    estaDesbloqueado,
    porcentaje(totalModulos) {
      if (!totalModulos) {
        return 0;
      }
      return Math.round((estado.completados.length / totalModulos) * 100);
    },
    sumarPuntos(puntos) {
      estado.puntuacion += puntos;
      persistir();
    },
    completarModulo(id) {
      if (!estaCompletado(id)) {
        estado.completados.push(id);
        persistir();
      }
    },
    otorgarSello(id) {
      if (!estado.sellos.includes(id)) {
        estado.sellos.push(id);
        persistir();
        return true;
      }
      return false;
    },
    sellos() {
      return [...estado.sellos];
    },
    tieneSello(id) {
      return estado.sellos.includes(id);
    },
    viajeCompletado(totalModulos) {
      return estado.completados.length >= totalModulos;
    },
    onboardingVisto() {
      return estado.onboardingVisto;
    },
    marcarOnboardingVisto() {
      estado.onboardingVisto = true;
      persistir();
    },
    nombre() {
      return estado.nombre;
    },
    guardarNombre(nombre) {
      estado.nombre = String(nombre).trim().slice(0, 60);
      persistir();
    },
    ronda() {
      return copiarRonda(estado.ronda);
    },
    guardarRonda(ronda) {
      estado.ronda = copiarRonda(ronda);
      persistir();
    },
    limpiarRonda() {
      estado.ronda = null;
      persistir();
    },
    aciertosPrimerIntento() {
      return estado.aciertosPrimerIntento;
    },
    registrarAciertoPrimerIntento() {
      estado.aciertosPrimerIntento += 1;
      persistir();
    },
    rachaMaxima() {
      return estado.rachaMaxima;
    },
    registrarRacha(racha) {
      if (racha > estado.rachaMaxima) {
        estado.rachaMaxima = racha;
        persistir();
      }
    },
    fichasVistas(moduloId) {
      const lista = estado.fichasVistas[String(moduloId)];
      return Array.isArray(lista) ? [...lista] : [];
    },
    marcarFichaVista(moduloId, indice) {
      const clave = String(moduloId);
      if (!Array.isArray(estado.fichasVistas[clave])) {
        estado.fichasVistas[clave] = [];
      }
      if (!estado.fichasVistas[clave].includes(indice)) {
        estado.fichasVistas[clave].push(indice);
        persistir();
      }
    },
    practicaHecha(moduloId) {
      return estado.practicaHecha.includes(moduloId);
    },
    registrarPractica(moduloId) {
      if (!estado.practicaHecha.includes(moduloId)) {
        estado.practicaHecha.push(moduloId);
        persistir();
        return true;
      }
      return false;
    },
    logros() {
      return [...estado.logros];
    },
    sincronizarLogros(definiciones) {
      const vista = snapshot();
      const nuevos = [];
      definiciones.forEach((def) => {
        if (!estado.logros.includes(def.id) && def.seCumple(vista)) {
          estado.logros.push(def.id);
          nuevos.push(def);
        }
      });
      if (nuevos.length) {
        persistir();
      }
      return nuevos;
    },
    fechaCompletado() {
      return estado.fechaCompletado;
    },
    marcarFechaCompletado() {
      if (!estado.fechaCompletado) {
        estado.fechaCompletado = new Date().toISOString();
        persistir();
      }
    },
    reiniciar() {
      const nombre = estado.nombre;
      const onboardingVisto = estado.onboardingVisto;
      estado = estadoInicial();
      estado.nombre = nombre;
      estado.onboardingVisto = onboardingVisto;
      persistir();
    }
  };
})();
