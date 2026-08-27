/**
 * Catálogo de estudio y reglas ligeras de juego (SRP).
 * La UI no inventa umbrales ni textos de fichas: solo consume este archivo.
 */
const XP_PRACTICA_FICHAS = 15;
const COMBO_UMBRAL = 3;
const COMBO_BONUS = 2;
const COMBO_TOPE_RONDA = 8;

const NIVELES = [
  { nivel: 1, xpMin: 0, titulo: "Aprendiz" },
  { nivel: 2, xpMin: 60, titulo: "Cosechador" },
  { nivel: 3, xpMin: 140, titulo: "Fermentador" },
  { nivel: 4, xpMin: 240, titulo: "Secador" },
  { nivel: 5, xpMin: 360, titulo: "Tostador" },
  { nivel: 6, xpMin: 500, titulo: "Chocolatero" }
];

const SELLOS = [
  { id: 1, nombre: "Sello del árbol", detalle: "Cultivo a la sombra" },
  { id: 2, nombre: "Sello de la mazorca", detalle: "Cosecha madura" },
  { id: 3, nombre: "Sello del cajón", detalle: "Fermentación viva" },
  { id: 4, nombre: "Sello del sol", detalle: "Secado gradual" },
  { id: 5, nombre: "Sello del tueste", detalle: "Aroma revelado" },
  { id: 6, nombre: "Sello de la tableta", detalle: "Chocolate templado" }
];

const ESTUDIO = {
  1: {
    datoClave: "Theobroma cacao significa “alimento de los dioses”. El árbol es americano, tropical y pide sombra: no es un cultivo de sol pelado.",
    pasos: [
      { titulo: "Clima y sitio", detalle: "Húmedo, temperatura estable y protección del viento. El cacao sufre con sequía y calor extremo." },
      { titulo: "Sombra agroforestal", detalle: "Se planta junto a otros árboles. Esa cubierta cuida el suelo y baja el estrés hídrico." },
      { titulo: "Espera productiva", detalle: "Tarda de 3 a 5 años en dar mazorcas de forma regular. No hay atajos de meses." },
      { titulo: "Cuidado del árbol", detalle: "Poda ligera, suelo cubierto y sombra constante. Un árbol bien tratado produce durante décadas." }
    ],
    fichas: [
      { frente: "Theobroma cacao", dorso: "Nombre científico del árbol. Nació en América tropical y de ahí viajó a África y Asia.", terminoId: "theobroma" },
      { frente: "¿Por qué sombra?", dorso: "El sol directo permanente estresa al árbol: pierde agua, se calienta y da peor fruto.", terminoId: "agroforesteria" },
      { frente: "Agroforestería", dorso: "Cacao + otros árboles. Hay biodiversidad, suelo más vivo y un microclima fresco.", terminoId: "agroforesteria" },
      { frente: "Primera cosecha", dorso: "Lo habitual es esperar 3 a 5 años. Un árbol joven no “adelanta” mazorcas maduras." },
      { frente: "Clima ideal", dorso: "Trópico húmedo, sin heladas. Sequía fuerte o calor seco bajan rendimiento y calidad." },
      { frente: "Mazorca", dorso: "Es el fruto. Dentro van las semillas con pulpa, listas para fermentar después de cosechar.", terminoId: "mazorca" }
    ]
  },
  2: {
    datoClave: "Solo se corta la mazorca madura, y sin herir el cojín floral: de ahí nacerán las próximas flores.",
    pasos: [
      { titulo: "Mirar madurez", detalle: "Color, sonido al golpear y temporada. Una mazorca verde no “gana tiempo”: pierde calidad." },
      { titulo: "Cortar con cuidado", detalle: "Cuchillo o tijera, cerca del fruto, sin golpear el tronco. El cojín floral se protege." },
      { titulo: "Abrir el fruto", detalle: "Las semillas salen cubiertas de mucílago, una pulpa blanca y dulce." },
      { titulo: "Llevar a fermentar", detalle: "Los granos con pulpa no se lavan del todo: esa pulpa alimenta la fermentación." }
    ],
    fichas: [
      { frente: "¿Por qué madura?", dorso: "En la mazorca verde el mucílago tiene pocos azúcares. La fermentación nace mal y el sabor se queda corto.", terminoId: "mazorca" },
      { frente: "Mucílago", dorso: "Pulpa dulce que cubre la semilla. Es el alimento de levaduras y bacterias.", terminoId: "mucilago" },
      { frente: "Cojín floral", dorso: "Punto del tronco o rama de donde salen flores y nuevas mazorcas. Cortarlo es cortar la cosecha siguiente.", terminoId: "cojin-floral" },
      { frente: "Herramienta", dorso: "Se corta; no se arranca. Arrancar desgarra corteza y cojines." },
      { frente: "Después del corte", dorso: "El grano va con pulpa al cajón o montón. Ahí empieza el sabor, no en el árbol." }
    ]
  },
  3: {
    datoClave: "Sin fermentación no hay chocolate de verdad: solo se secaría un grano astringente, sin precursores de aroma.",
    pasos: [
      { titulo: "Apilar con pulpa", detalle: "Cajones, montones o canastas. Los granos necesitan masa y humedad para que trabajen los microbios." },
      { titulo: "Levaduras primero", detalle: "Comen los azúcares del mucílago y suben un poco el calor. Dura el arranque de los días." },
      { titulo: "Bacterias después", detalle: "Suben temperatura y acidez. El grano se transforma por dentro." },
      { titulo: "Volteos", detalle: "Se remueve para airear y homogeneizar. Una fermentación típica dura unos 5 a 7 días." },
      { titulo: "Precursores listos", detalle: "El tostado no inventa el chocolate: revela lo que aquí se preparó." }
    ],
    fichas: [
      { frente: "¿Para qué fermentar?", dorso: "No es secar más rápido. Es bioquímica: se forman los precursores del sabor a chocolate.", terminoId: "fermentacion" },
      { frente: "Levaduras", dorso: "Actúan primero sobre el mucílago. Sin azúcares (mazorca verde) trabajan mal." },
      { frente: "Bacterias", dorso: "Llegan después. Cambian acidez y temperatura; el grano deja de ser “crudo” por dentro." },
      { frente: "5 a 7 días", dorso: "Rango habitual, con volteos. 8 horas no alcanzan; un mes no es el estándar de finca." },
      { frente: "Astringente", dorso: "Si se fermenta mal, el cacao queda seco en la boca y con poco aroma. El tueste no lo arregla del todo.", terminoId: "astringente" },
      { frente: "Volteos", dorso: "Mueven el montón para que no se ahogue ni se sobrecaliente en un solo punto." }
    ]
  },
  4: {
    datoClave: "El grano se seca hasta un 6–8% de humedad, despacio. Un golpe de calor “cierra” la cáscara y deja agua adentro.",
    pasos: [
      { titulo: "Salir del cajón", detalle: "Tras fermentar, el grano sigue muy húmedo. Hay que bajar agua para que no enmohezca." },
      { titulo: "Extender al sol", detalle: "Pasera o tendal, capa fina. El método tradicional más común es el sol de finca." },
      { titulo: "Secar gradual", detalle: "Se voltea y se cubre si llueve. El calor violento endurece por fuera." },
      { titulo: "Meta 6–8%", detalle: "Bastante seco para guardar, no tanto como para partir el haba. Casi 0% es un error." }
    ],
    fichas: [
      { frente: "¿Por qué secar?", dorso: "Conservar. Humedad alta = moho y olores. Humedad nula = grano frágil que se rompe." },
      { frente: "6 a 8%", dorso: "Humedad de destino. Es el equilibrio entre guardar y no desmenuzar el haba." },
      { frente: "Pasera / tendal", dorso: "Mesas o superficies al aire. Ahí se tiende el cacao al sol, volteándolo.", terminoId: "pasera" },
      { frente: "“Cerrar” el grano", dorso: "Calor de golpe: cáscara dura, humedad adentro. Parece seco y luego sale el defecto.", terminoId: "tendal" },
      { frente: "Defectos de un mal secado", dorso: "Moho, olor a humo o a humedad, pérdida de calidad. El sol controlado sigue siendo el estándar de finca." }
    ]
  },
  5: {
    datoClave: "El tueste revela el chocolate, no lo crea: si la fermentación fue pobre, el horno no inventa aromas finos.",
    pasos: [
      { titulo: "Grano seco y limpio", detalle: "Parte de un haba ya fermentada y secada. El tueste baja un resto de humedad." },
      { titulo: "Calor a medida", detalle: "Tiempo y temperatura cambian según origen, fermentación y uso (tableta, cobertura, polvo)." },
      { titulo: "Descascarillar", detalle: "El calor afloja la cascarilla. Debajo quedan los nibs." },
      { titulo: "No pasarse", detalle: "De más: notas a quemado. De menos: sabor crudo o ácido." }
    ],
    fichas: [
      { frente: "¿Qué hace el tueste?", dorso: "Transforma los precursores de la fermentación en aroma a chocolate y suelta la cascarilla.", terminoId: "cascarilla" },
      { frente: "Un perfil para todos?", dorso: "No. Cada lote pide un calor distinto. Copiar minutos y grados “porque sí” aplasta el origen." },
      { frente: "Tueste de más", dorso: "Se pierden notas finas y aparece amargor o sabor a quemado." },
      { frente: "Tueste de menos", dorso: "Quedan sabores crudos, verdes o demasiado ácidos." },
      { frente: "Fermentación + tueste", dorso: "Son pareja. El horno no repara un cajón mal llevado: solo muestra lo que hay." },
      { frente: "Cascarilla", dorso: "Cáscara fina del haba tostada. Se separa; lo que vale para moler son los nibs.", terminoId: "cascarilla" }
    ]
  },
  6: {
    datoClave: "Nibs → pasta → conchado → temperado. Saltar el templado deja la tableta opaca, blanda o con grasa en la superficie.",
    pasos: [
      { titulo: "Nibs", detalle: "Se quita la cascarilla. Quedan trozos de haba tostada, listos para moler.", terminoId: "nibs" },
      { titulo: "Licor o pasta", detalle: "Al moler los nibs sale una masa. Es la base del chocolate; de ahí también salen manteca y sólidos.", terminoId: "licor" },
      { titulo: "Receta", detalle: "Pasta, manteca, azúcar y a veces leche. El porcentaje de cacao no sustituye un buen proceso." },
      { titulo: "Conchado", detalle: "Amasado largo: alisa textura, baja humedad residual y suaviza ácidos.", terminoId: "conchado" },
      { titulo: "Temperado", detalle: "Se ordena la manteca en cristales estables: brillo, chasquido y buen desmolde.", terminoId: "temperado" }
    ],
    fichas: [
      { frente: "Nibs", dorso: "Haba tostada y sin cascarilla. No es polvo instantáneo ni mucílago.", terminoId: "nibs" },
      { frente: "Licor de cacao", dorso: "Pasta que sale al moler nibs. Aunque se llame licor, no es una bebida alcohólica.", terminoId: "licor" },
      { frente: "Manteca de cacao", dorso: "Grasa natural del cacao. Da fluidez y, bien templada, el “snap” de la tableta.", terminoId: "manteca" },
      { frente: "Conchado", dorso: "No es fermentar otra vez. Es amasar para que el chocolate deje de sentirse arenoso o agresivo.", terminoId: "conchado" },
      { frente: "Temperado", dorso: "Control de temperatura para cristalizar la manteca. Sin eso: bloom, opacidad, mal desmolde.", terminoId: "temperado" },
      { frente: "Orden del proceso", dorso: "Primero limpiar (nibs), luego moler, después conchar y al final templar. Invertir el orden rompe textura o brillo." }
    ]
  }
};

function obtenerEstudio(id) {
  return ESTUDIO[id] || null;
}

function obtenerSello(id) {
  return SELLOS.find((sello) => sello.id === id) || null;
}

function nivelDesdeXp(xp) {
  let actual = NIVELES[0];
  NIVELES.forEach((tramo) => {
    if (xp >= tramo.xpMin) {
      actual = tramo;
    }
  });
  return actual;
}

function siguienteNivel(xp) {
  const actual = nivelDesdeXp(xp);
  return NIVELES.find((tramo) => tramo.nivel === actual.nivel + 1) || null;
}

function progresoNivel(xp) {
  const actual = nivelDesdeXp(xp);
  const siguiente = siguienteNivel(xp);
  if (!siguiente) {
    return 100;
  }
  const span = siguiente.xpMin - actual.xpMin;
  return Math.round(((xp - actual.xpMin) / span) * 100);
}

function bonusCombo(racha, yaOtorgadoEnRonda) {
  if (racha < COMBO_UMBRAL) {
    return 0;
  }
  const hueco = COMBO_TOPE_RONDA - yaOtorgadoEnRonda;
  if (hueco <= 0) {
    return 0;
  }
  return Math.min(COMBO_BONUS, hueco);
}
