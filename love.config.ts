/**
 * Todo lo que hay que personalizar está en este archivo.
 * Los textos son ejemplos: cámbialos por los de ustedes.
 */
export const loveConfig = {
  /** Nombre de tu pareja. Aparece en el mensaje final y en el monitor. */
  partnerName: "Alex",

  /** Con `true` simula que la persona ya llegó, para probar sin moverte. Ponlo en `false` el día real. */
  testMode: true,

  /** Punto de encuentro. El ejemplo es la Torre Eiffel. */
  meetingPoint: {
    lat: 48.85837,
    lng: 2.294481,
    name: "Nuestro lugar especial ✨",
    description: "Un lugar que significa mucho para los dos 🌟",
    hint: "Ese lugar donde empezó todo...",
    /** Distancia máxima en metros para dar la misión por cumplida. */
    radius: 50,
  },

  /** Misión 1: una pregunta que solo ustedes dos saben. `answer` debe ser igual a una de las opciones. */
  firstDate: {
    question: "¿Recuerdas qué hicimos en nuestra primera cita?",
    options: [
      "Fuimos al cine 🎬",
      "Fuimos a bailar 💃",
      "Fuimos a tomar café ☕",
      "Fuimos a caminar por el parque 🌳",
    ],
    answer: "Fuimos a caminar por el parque 🌳",
    success: "Ese día fue mágico... ✨",
    hint: "Te doy una pista: estábamos al aire libre... 🌿",
  },

  /** Misión 2: tres fotos en `public/memories/`. Vienen imágenes de ejemplo. */
  memories: [
    {
      src: "/memories/1.svg",
      alt: "Recuerdo 1",
      caption: "Cada sonrisa tuya ilumina mi día ✨",
      title: "Primer Recuerdo",
    },
    {
      src: "/memories/2.svg",
      alt: "Recuerdo 2",
      caption: "Momentos que guardo en mi corazón 💝",
      title: "Segundo Recuerdo",
    },
    {
      src: "/memories/3.svg",
      alt: "Recuerdo 3",
      caption: "Contigo todo es más bonito 🌸",
      title: "Tercer Recuerdo",
    },
  ],

  /** Misión final: se muestran uno a uno. "¿Me encontraste?" debe quedarse en la cuarta posición. */
  finalMessages: [
    "¡Misión Final!",
    "Este lugar es muy especial para nosotros...",
    "👀 Mira a tu alrededor y encuéntrame",
    "¿Me encontraste?",
    "Hemos llegado al final de nuestra aventura",
    "Cada paso, cada risa, cada momento...",
    "Todo nos ha llevado hasta aquí",
  ],

  /** La gran pregunta y la respuesta cuando dice que sí. */
  proposal: {
    question: "¿Quieres ser mi pareja?",
    thanks: "Gracias por compartir esta aventura conmigo. ¡Te quiero mucho! 💕",
  },
};
