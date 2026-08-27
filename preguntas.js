/**
 * Catálogo de módulos, glosario y logros.
 * Única fuente de contenido educativo (SRP): la UI solo consume estos datos.
 */
const PUNTOS_POR_ACIERTO = 10;
const PUNTOS_BONUS_PRIMER_INTENTO = 5;
const ACIERTOS_OJO_CLINICO = 10;

const GLOSARIO = [
  {
    id: "theobroma",
    termino: "Theobroma cacao",
    aliases: [],
    definicion: "Nombre científico del árbol del cacao. En griego, Theobroma significa “alimento de los dioses”."
  },
  {
    id: "agroforesteria",
    termino: "sistemas agroforestales",
    aliases: ["agroforestales"],
    definicion: "Cultivo del cacao junto a otros árboles. La sombra protege el suelo, reduce el estrés hídrico y favorece la biodiversidad."
  },
  {
    id: "mazorca",
    termino: "mazorca",
    aliases: ["mazorcas"],
    definicion: "Fruto del cacao. En su interior están las semillas cubiertas de pulpa, que luego se fermentan y secan."
  },
  {
    id: "mucilago",
    termino: "mucílago",
    aliases: [],
    definicion: "Pulpa blanca y dulce que cubre las semillas recién extraídas. Sus azúcares alimentan la fermentación."
  },
  {
    id: "cojin-floral",
    termino: "cojín floral",
    aliases: [],
    definicion: "Punto del tronco o de las ramas de donde nacen flores y nuevas mazorcas. Dañarlo afecta cosechas futuras."
  },
  {
    id: "fermentacion",
    termino: "fermentación",
    aliases: [],
    definicion: "Proceso de varios días en el que levaduras y bacterias transforman el grano y generan los precursores del sabor a chocolate."
  },
  {
    id: "astringente",
    termino: "astringente",
    aliases: [],
    definicion: "Sensación seca y rugosa en la boca. Un cacao mal fermentado suele quedar astringente y con poco aroma."
  },
  {
    id: "pasera",
    termino: "paseras",
    aliases: ["pasera"],
    definicion: "Superficie elevada, a menudo de madera, donde se tiende el cacao para secarlo al sol."
  },
  {
    id: "tendal",
    termino: "tendales",
    aliases: ["tendal"],
    definicion: "Área o mesa de secado al aire. Junto con las paseras, es el método tradicional más usado en finca."
  },
  {
    id: "cascarilla",
    termino: "cascarilla",
    aliases: [],
    definicion: "Cáscara fina del grano tostado. Se separa para dejar los nibs, la parte que se muele."
  },
  {
    id: "nibs",
    termino: "nibs",
    aliases: [],
    definicion: "Trozos de haba de cacao tostado y descascarillado. Al molerlos se obtiene el licor o pasta de cacao."
  },
  {
    id: "licor",
    termino: "licor o pasta de cacao",
    aliases: ["pasta de cacao", "licor"],
    definicion: "Masa que resulta de moler los nibs. Es la base del chocolate; de ella también se separan manteca y sólidos."
  },
  {
    id: "manteca",
    termino: "manteca de cacao",
    aliases: ["manteca"],
    definicion: "Grasa natural del cacao. Da fluidez al chocolate y, bien temperada, brillo y chasquido a la tableta."
  },
  {
    id: "conchado",
    termino: "conchado",
    aliases: [],
    definicion: "Amasado prolongado de la pasta. Suaviza textura y sabor, reduce humedad residual y volatiliza ácidos."
  },
  {
    id: "temperado",
    termino: "temperado",
    aliases: [],
    definicion: "Control de temperatura para cristalizar la manteca de cacao de forma estable: brillo, buen quiebre y desmolde."
  }
];

const LOGROS = [
  {
    id: "primer-paso",
    titulo: "Primer paso",
    descripcion: "Completaste el cultivo, el primer proceso del viaje.",
    seCumple(estado) {
      return estado.completados.includes(1);
    }
  },
  {
    id: "mitad-viaje",
    titulo: "Mitad del viaje",
    descripcion: "Recorriste tres de los seis procesos del cacao.",
    seCumple(estado) {
      return estado.completados.length >= 3;
    }
  },
  {
    id: "maestro",
    titulo: "Maestro del cacao",
    descripcion: "Completaste los seis procesos, del árbol a la tableta.",
    seCumple(estado) {
      return estado.completados.length >= 6;
    }
  },
  {
    id: "ojo-clinico",
    titulo: "Ojo clínico",
    descripcion: `Lograste ${ACIERTOS_OJO_CLINICO} aciertos al primer intento.`,
    seCumple(estado) {
      return estado.aciertosPrimerIntento >= ACIERTOS_OJO_CLINICO;
    }
  },
  {
    id: "estudioso",
    titulo: "Estudioso",
    descripcion: "Volteaste todas las fichas de estudio en tres estaciones.",
    seCumple(estado) {
      return (estado.practicaHecha || []).length >= 3;
    }
  }
];

const MODULOS = [
  {
    id: 1,
    titulo: "El árbol y el cultivo",
    resumen: "Origen, clima y forma de cultivar el cacao.",
    imagen: "img/modulo1.svg",
    imagenAlt: "Ilustración del árbol de cacao con mazorcas",
    contenido: [
      "El cacao (Theobroma cacao) es un árbol tropical nativo de América. Crece mejor en climas húmedos, con sombra y temperaturas estables.",
      "En sistemas agroforestales, el cacao convive con otros árboles. Esa sombra protege el suelo, reduce estrés hídrico y favorece la biodiversidad.",
      "Un árbol suele tardar entre tres y cinco años en producir mazorcas de forma regular."
    ],
    preguntas: [
      {
        tipo: "si_no",
        enunciado: "¿El cacao es originario de América tropical?",
        opciones: ["Sí", "No"],
        correcta: 0,
        feedback: "El cacao nació en América tropical. Desde ahí se expandió a otras regiones del mundo."
      },
      {
        tipo: "multiple",
        enunciado: "¿Cuánto tarda, aproximadamente, un árbol de cacao en producir frutos de forma regular?",
        opciones: ["De 6 a 8 meses", "De 3 a 5 años", "De 12 a 15 años"],
        correcta: 1,
        feedback: "Lo habitual es esperar de 3 a 5 años antes de una producción estable."
      },
      {
        tipo: "si_no",
        enunciado: "¿El cacao se cultiva mejor a pleno sol, sin ningún tipo de sombra?",
        opciones: ["Sí", "No"],
        correcta: 1,
        feedback: "Tradicionalmente se cultiva con sombra. El sol directo permanente suele estresar al árbol."
      },
      {
        tipo: "multiple",
        enunciado: "Si se planta cacao a pleno sol de forma permanente, ¿cuál es el efecto más probable?",
        opciones: [
          "El árbol produce mazorcas en pocos meses",
          "El árbol se estresa por calor y falta de agua",
          "El suelo se vuelve más fértil de inmediato"
        ],
        correcta: 1,
        feedback: "La sombra amortigua calor y sequía. Sin ella, el árbol gasta energía en sobrevivir, no en dar fruto de calidad."
      },
      {
        tipo: "multiple",
        enunciado: "¿Por qué un sistema agroforestal favorece al cacao?",
        opciones: [
          "Porque elimina por completo la necesidad de lluvia",
          "Porque la sombra y otras plantas protegen el suelo y reducen el estrés",
          "Porque adelanta la primera cosecha a menos de un año"
        ],
        correcta: 1,
        feedback: "No es magia: la sombra y la biodiversidad mejoran microclima y suelo. El árbol sigue necesitando años y agua."
      }
    ]
  },
  {
    id: 2,
    titulo: "La cosecha",
    resumen: "Cómo se recogen las mazorcas sin dañar el árbol.",
    imagen: "img/modulo2.svg",
    imagenAlt: "Ilustración de una mazorca de cacao lista para cosechar",
    contenido: [
      "La mazorca se cosecha cuando está madura. Cortar frutos verdes reduce calidad y rendimiento.",
      "Las semillas van cubiertas por una pulpa blanca y dulce, el mucílago, clave para la fermentación posterior.",
      "Al cortar hay que cuidar el cojín floral: de ahí saldrán las próximas flores y mazorcas."
    ],
    preguntas: [
      {
        tipo: "si_no",
        enunciado: "¿Se deben cosechar mazorcas todavía inmaduras para adelantar el proceso?",
        opciones: ["Sí", "No"],
        correcta: 1,
        feedback: "Solo se cosechan mazorcas maduras. Las verdes perjudican el sabor y el proceso siguiente."
      },
      {
        tipo: "multiple",
        enunciado: "¿Qué cubre las semillas de cacao recién extraídas?",
        opciones: ["Una cáscara seca", "Una pulpa o mucílago", "Una capa de cera"],
        correcta: 1,
        feedback: "El mucílago alimenta los microorganismos de la fermentación y aporta azúcares."
      },
      {
        tipo: "si_no",
        enunciado: "¿Durante la cosecha hay que proteger el cojín floral del árbol?",
        opciones: ["Sí", "No"],
        correcta: 0,
        feedback: "El cojín floral es el punto de donde nacerán nuevas flores. Dañarlo afecta cosechas futuras."
      },
      {
        tipo: "multiple",
        enunciado: "¿Por qué cosechar mazorcas verdes perjudica la fermentación?",
        opciones: [
          "Porque el mucílago aún no tiene azúcares suficientes para alimentar el proceso",
          "Porque el árbol deja de florecer para siempre",
          "Porque el grano se tuesta solo dentro del fruto"
        ],
        correcta: 0,
        feedback: "La pulpa inmadura aporta menos azúcares. Sin ese “alimento”, levaduras y bacterias trabajan mal y el sabor se queda corto."
      },
      {
        tipo: "multiple",
        enunciado: "Si se golpea o corta el cojín floral, ¿cuál es la consecuencia más directa?",
        opciones: [
          "Mejora el aroma del chocolate",
          "Se comprometen las flores y mazorcas que nacerían en ese punto",
          "El mucílago se vuelve más dulce"
        ],
        correcta: 1,
        feedback: "Ese cojín es un yacimiento de flores. Dañarlo no endulza el grano: reduce la cosecha siguiente."
      }
    ]
  },
  {
    id: 3,
    titulo: "La fermentación",
    resumen: "El paso que despierta los precursores del sabor.",
    imagen: "img/modulo3.svg",
    imagenAlt: "Ilustración de cajones de fermentación de cacao",
    contenido: [
      "Tras la cosecha, los granos con pulpa se fermentan en cajones, montones o canastas durante varios días.",
      "Primero actúan las levaduras y luego las bacterias. Ese cambio de temperatura y acidez transforma el grano.",
      "Sin una buena fermentación, el cacao queda astringente y con poco aroma a chocolate."
    ],
    preguntas: [
      {
        tipo: "multiple",
        enunciado: "¿Cuánto suele durar una fermentación tradicional de cacao?",
        opciones: ["Unas 8 horas", "De 5 a 7 días", "Un mes completo"],
        correcta: 1,
        feedback: "En la mayoría de orígenes la fermentación dura alrededor de 5 a 7 días, con volteos."
      },
      {
        tipo: "si_no",
        enunciado: "¿La fermentación ayuda a formar los precursores del sabor a chocolate?",
        opciones: ["Sí", "No"],
        correcta: 0,
        feedback: "Sí. Ahí se generan compuestos que luego el tostado convertirá en aroma a chocolate."
      },
      {
        tipo: "si_no",
        enunciado: "¿La fermentación sirve solo para secar el grano más rápido?",
        opciones: ["Sí", "No"],
        correcta: 1,
        feedback: "No. Su función principal es bioquímica: transformar el grano y preparar el sabor."
      },
      {
        tipo: "multiple",
        enunciado: "¿Por qué un cacao mal fermentado queda astringente y con poco aroma?",
        opciones: [
          "Porque no se formaron los precursores que el tostado debería transformar",
          "Porque el secado elimina toda la cascarilla antes de tiempo",
          "Porque el árbol era demasiado joven"
        ],
        correcta: 0,
        feedback: "El tueste no inventa lo que la fermentación no preparó. Sin precursores, el grano sigue duro, ácido o astringente."
      },
      {
        tipo: "ordenar",
        enunciado: "Ordena los pasos de una fermentación bien hecha.",
        items: [
          "Colocar los granos con pulpa en cajones, montones o canastas",
          "Las levaduras consumen los azúcares del mucílago",
          "Las bacterias suben la temperatura y la acidez",
          "Se forman los precursores que luego darán aroma a chocolate"
        ],
        feedback: "Primero el medio (granos con pulpa), luego levaduras, después bacterias y, al final, los precursores del sabor. El secado y el tueste vienen después."
      }
    ]
  },
  {
    id: 4,
    titulo: "El secado",
    resumen: "Bajar la humedad para conservar el grano.",
    imagen: "img/modulo4.svg",
    imagenAlt: "Ilustración de cacao secándose al sol sobre paseras",
    contenido: [
      "Después de fermentar, el grano aún tiene mucha humedad. Hay que secarlo hasta cerca del 6-8%.",
      "El secado solar sobre paseras o tendales es el método más tradicional. Debe ser gradual para no “cerrar” el grano.",
      "Un secado mal hecho favorece moho, olores extraños y pérdida de calidad."
    ],
    preguntas: [
      {
        tipo: "multiple",
        enunciado: "¿Cuál es la humedad aproximada que se busca al final del secado?",
        opciones: ["20 a 25%", "6 a 8%", "Menos del 1%"],
        correcta: 1,
        feedback: "Alrededor de 6-8% permite conservar el grano sin que se rompa o enmohezca con facilidad."
      },
      {
        tipo: "si_no",
        enunciado: "¿Secar el cacao demasiado rápido, a calor muy fuerte, siempre mejora la calidad?",
        opciones: ["Sí", "No"],
        correcta: 1,
        feedback: "Un calor excesivo puede endurecer la cáscara y dejar humedad adentro. El secado debe ser controlado."
      },
      {
        tipo: "multiple",
        enunciado: "¿Cuál es el método tradicional más común para secar cacao?",
        opciones: ["Liofilización industrial", "Secado al sol", "Hervido del grano"],
        correcta: 1,
        feedback: "El sol sobre paseras o tendales sigue siendo el método más usado en finca."
      },
      {
        tipo: "multiple",
        enunciado: "¿Qué ocurre si se seca el grano con calor muy fuerte y de golpe?",
        opciones: [
          "La cáscara se endurece y puede quedar humedad adentro, con riesgo de moho",
          "El grano llega al 6-8% en minutos, sin ningún defecto",
          "El mucílago se regenera sobre la semilla"
        ],
        correcta: 0,
        feedback: "Eso se llama “cerrar” el grano: por fuera parece seco, por dentro sigue húmedo. El calor violento no sustituye un secado gradual."
      },
      {
        tipo: "multiple",
        enunciado: "¿Por qué no se busca dejar el grano casi al 0% de humedad?",
        opciones: [
          "Porque un grano demasiado seco se parte y pierde calidad",
          "Porque el chocolate ya no se podría temperar",
          "Porque la fermentación se reinicia sola"
        ],
        correcta: 0,
        feedback: "El rango 6-8% es un equilibrio: bastante seco para conservar, no tanto como para volver el haba frágil."
      }
    ]
  },
  {
    id: 5,
    titulo: "El tostado",
    resumen: "El calor que revela el aroma a chocolate.",
    imagen: "img/modulo5.svg",
    imagenAlt: "Ilustración de granos de cacao tostándose",
    contenido: [
      "El tostado reduce humedad restante, facilita quitar la cascarilla y desarrolla el aroma.",
      "El tiempo y la temperatura cambian según el origen, la fermentación y el uso final del cacao.",
      "Un tueste excesivo quema notas finas; uno insuficiente deja sabores crudos o ácidos."
    ],
    preguntas: [
      {
        tipo: "si_no",
        enunciado: "¿El tostado es uno de los pasos que desarrolla el aroma típico a chocolate?",
        opciones: ["Sí", "No"],
        correcta: 0,
        feedback: "Correcto. El calor transforma los precursores creados en la fermentación."
      },
      {
        tipo: "multiple",
        enunciado: "¿Qué ocurre si el cacao se tuesta en exceso?",
        opciones: [
          "Se vuelve más afrutado",
          "Se pierden notas finas y puede saber a quemado",
          "Recupera la pulpa original"
        ],
        correcta: 1,
        feedback: "Un tueste demasiado agresivo enmascara el origen y deja amargor o sabor a quemado."
      },
      {
        tipo: "si_no",
        enunciado: "¿Todos los cacaos deben tostarse exactamente igual, sin importar el origen?",
        opciones: ["Sí", "No"],
        correcta: 1,
        feedback: "Cada lote pide un perfil distinto. El origen y la fermentación cambian el tueste ideal."
      },
      {
        tipo: "multiple",
        enunciado: "Si la fermentación fue deficiente, ¿qué se puede esperar del tostado?",
        opciones: [
          "El tostado no puede crear de la nada todos los aromas que faltan",
          "Cualquier tueste convierte el grano en chocolate fino",
          "El grano recupera el mucílago perdido"
        ],
        correcta: 0,
        feedback: "El tueste revela lo que la fermentación preparó. Si no hubo precursores, el calor no “arregla” el lote."
      },
      {
        tipo: "multiple",
        enunciado: "¿Por qué un mismo perfil de tueste no sirve para todos los orígenes?",
        opciones: [
          "Porque fermentación, humedad y uso final cambian el calor que necesita cada lote",
          "Porque todos los cacaos tienen exactamente la misma química",
          "Porque el temperado ocurre durante el tueste"
        ],
        correcta: 0,
        feedback: "Origen, fermentación y destino (tableta, cobertura, cacao en polvo) piden tiempos y temperaturas distintos."
      }
    ]
  },
  {
    id: 6,
    titulo: "Del grano al chocolate",
    resumen: "Nibs, licor, conchado y temperado.",
    imagen: "img/modulo6.svg",
    imagenAlt: "Ilustración de chocolate elaborado a partir del cacao",
    contenido: [
      "Tras el tostado se separa la cascarilla y quedan los nibs. Al molerlos se obtiene licor o pasta de cacao.",
      "De esa pasta se pueden separar manteca y sólidos. El chocolate combina pasta, manteca, azúcar y, a veces, leche.",
      "El conchado suaviza textura y sabor. El temperado ordena la grasa para que la tableta brille y cruja."
    ],
    preguntas: [
      {
        tipo: "multiple",
        enunciado: "¿Qué se obtiene al moler los nibs de cacao?",
        opciones: ["Cacao en polvo instantáneo", "Licor o pasta de cacao", "Mucílago fresco"],
        correcta: 1,
        feedback: "Los nibs molidos se convierten en pasta o licor de cacao, base del chocolate."
      },
      {
        tipo: "si_no",
        enunciado: "¿El conchado ayuda a suavizar la textura y el sabor del chocolate?",
        opciones: ["Sí", "No"],
        correcta: 0,
        feedback: "Sí. El conchado reduce humedad residual, volatiliza ácidos y alisa la pasta."
      },
      {
        tipo: "multiple",
        enunciado: "¿Para qué sirve el temperado del chocolate?",
        opciones: [
          "Para fermentar otra vez el grano",
          "Para ordenar la manteca de cacao y lograr brillo y buen quiebre",
          "Para subir la humedad del producto"
        ],
        correcta: 1,
        feedback: "El temperado cristaliza la manteca de cacao de forma estable: brillo, chasquido y desmolde."
      },
      {
        tipo: "multiple",
        enunciado: "¿Qué suele pasar si se moldea una tableta sin temperar?",
        opciones: [
          "Puede perder brillo, desmoldarse mal y mostrar grasa en la superficie",
          "El conchado se completa solo dentro del molde",
          "Los nibs vuelven a ser mazorca"
        ],
        correcta: 0,
        feedback: "Sin cristales estables de manteca, la tableta queda opaca, blanda o con “fat bloom”. El temperado no es un adorno."
      },
      {
        tipo: "ordenar",
        enunciado: "Ordena el camino del grano tostado hasta una tableta bien hecha.",
        items: [
          "Separar la cascarilla y obtener los nibs",
          "Moler los nibs hasta obtener licor o pasta",
          "Conchar para suavizar textura y sabor",
          "Temperar la manteca para lograr brillo y quiebre"
        ],
        feedback: "Primero se limpia el grano (nibs), luego se muele, después se concha y al final se templa. Invertir el orden rompe textura o brillo."
      }
    ]
  }
];

function obtenerModulo(id) {
  return MODULOS.find((modulo) => modulo.id === id) || null;
}

function obtenerTerminoGlosario(id) {
  return GLOSARIO.find((entrada) => entrada.id === id) || null;
}

function obtenerLogro(id) {
  return LOGROS.find((logro) => logro.id === id) || null;
}

function totalPreguntas() {
  return MODULOS.reduce((suma, modulo) => suma + modulo.preguntas.length, 0);
}

function puntosPorRespuesta(esPrimerIntento) {
  return PUNTOS_POR_ACIERTO + (esPrimerIntento ? PUNTOS_BONUS_PRIMER_INTENTO : 0);
}

function puntuacionMaxima() {
  return totalPreguntas() * puntosPorRespuesta(true);
}
