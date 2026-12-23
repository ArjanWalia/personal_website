import type { Activity, Filter } from "./activities";

/** Spanish labels for the filter buttons; the English names stay as the internal keys. */
export const filterLabelsEs: Record<Filter, string> = {
  Projects: "Proyectos",
  Research: "Investigación",
  Internships: "Pasantías",
  "Academics & Enrichment": "Académico y enriquecimiento",
  Music: "Música",
  Sports: "Deportes",
  Volunteering: "Voluntariado",
  All: "Todo",
};

type Text = Pick<Activity, "label" | "title" | "description"> &
  Partial<Pick<Activity, "highlights" | "footnote" | "sections">>;

/** Spanish text for each card, keyed by the card's `name`. Media and layout come from the English card. */
export const activityTextEs: Record<string, Text> = {
"Agent-Secure": {
  "label": "IA y seguridad",
  "title": "Agent-Secure: seguridad para agentes autónomos de IA",
  "description": "Desarrollé un sistema de seguridad que revisa las acciones de asistentes de IA antes de que accedan a archivos o ejecuten comandos, con un panel para supervisar riesgos y aprobar acciones.",
  "sections": [
    {
      "heading": "Lo que creé",
      "list": [
        "Medidas de seguridad que detectan actividad sospechosa, protegen información sensible y pausan acciones riesgosas para solicitar aprobación humana.",
        "Comprobaciones de alineación con la intención contextual, análisis de sensibilidad de datos, bloqueos por anomalías y límites adaptativos de tokens.",
        "Un panel con indicadores de riesgo, controles de aprobación y un espacio de ejecución."
      ]
    },
    {
      "heading": "Reconocimiento",
      "list": [
        "Primer premio, Voice Cursor Hackathon · junio de 2026"
      ]
    }
  ]
},
"Blue Ocean": {
  "label": "Emprendimiento",
  "title": "Minicurso Blue Ocean Student Entrepreneurs",
  "description": "Completé el minicurso Blue Ocean Student Entrepreneurs y obtuve un certificado."
},
  "Open Hearth": {
    label: "Tecnología accesible",
    title: "OpenHearth: un micrófono abierto para cada músico",
    description:
      "Un micrófono abierto en línea y gratuito para músicos neurodivergentes y subrepresentados: sin toxicidad, sin juicios, sin presión. OpenHearth ya conecta a más de 150 músicos y oyentes en India y Estados Unidos.",
    sections: [
      {
        heading: "Lo que creé",
        list: [
          "Una comunidad basada solo en la amabilidad, con monitoreo de IA para comentarios tóxicos.",
          "Controles para el anfitrión sobre el chat, las cámaras y los micrófonos, además de ajustes de comodidad sensorial.",
          "Un escenario global: artistas y público se conectan en línea desde distintos países.",
        ],
      },
      {
        heading: "Resultados reales",
        list: [
          "Más de 150 usuarios en la plataforma, entre músicos y público.",
          "Organicé cinco conciertos en vivo entre Estados Unidos e India.",
          "Los 16 músicos tuvieron su primera oportunidad de actuar ante un público global.",
          "El 50 % de los músicos expresó interés en volver a actuar.",
          "Añadí un chat monitoreado por IA para comentarios tóxicos y reescribí la difusión según la misión de cada organización sin fines de lucro y las necesidades de sus usuarios, ambos en respuesta a los primeros comentarios.",
        ],
      },
    ],
  },
  VirtuosoFix: {
    label: "Tecnología accesible",
    title: "VirtuosoFix para pianistas con discapacidades físicas",
    description:
      "Creé un programa en Python que utiliza varias bibliotecas para ayudar a pianistas con discapacidades físicas a leer y tocar partituras, y lo presenté en la feria de ciencias de mi condado.",
    sections: [
      {
        heading: "Por qué importa",
        text: "Los pianistas con destreza limitada necesitan comentarios de práctica que señalen exactamente qué notas fallaron. VirtuosoFix compara lo que se tocó con la partitura y muestra el resultado nota por nota.",
      },
      {
        heading: "Cómo funciona",
        steps: [
          "Grabación de la interpretación",
          "Alineación con la partitura MIDI de referencia",
          "Etiquetado de la precisión de cada nota",
          "Comentarios para la práctica",
        ],
      },
      {
        heading: "Lo que creé",
        list: [
          "Un programa en Python que compara una grabación con una partitura MIDI de referencia, clasifica cada error como de tono, de tiempo o combinado, y lo repara automáticamente desplazando el tiempo o reemplazando las notas incorrectas, generando una grabación corregida.",
          "Herramientas de recuperación de información musical: PyPianoRoll para la alineación de tonos y el reemplazo de notas, y pretty_midi para el análisis y la síntesis MIDI.",
          "NumPy y pandas para organizar los datos a nivel de nota.",
        ],
      },
      {
        heading: "Resultados reales",
        list: [
          "Tercer lugar en la Feria de Ciencias e Ingeniería de Contra Costa (marzo de 2026).",
          "Corrigió errores introducidos con más del 80 % de precisión en todas las categorías: 88,6 % en errores de tiempo, 84,7 % en errores de tono y 81,6 % cuando ambos ocurren a la vez.",
          "Ayuda a pianistas con destreza limitada a practicar y grabar de forma independiente.",
        ],
      },
    ],
  },
  AdapTune: {
    label: "Tecnología accesible",
    title: "Música adaptativa con IA para el manejo del estrés",
    description:
      "Ante la creciente crisis de salud mental entre estudiantes de secundaria en EE. UU., estoy trabajando en la idea de una aplicación accesible y privada que ayude a los estudiantes a manejar el estrés mediante música adaptativa.",
  },
  IEEE: {
    label: "Investigación en procesamiento digital de señales",
    title: "Clasificación acústica submarina ligera de fuentes de propulsión de embarcaciones",
    description:
      "Evalué modelos de aprendizaje automático, parámetros y técnicas de procesamiento digital de señales para mejorar la precisión con la que se pueden identificar los motores de embarcaciones a partir de su firma sonora.",
    sections: [
      {
        heading: "Por qué importa",
        text: "El aumento del tráfico marítimo genera más ruido ambiental que afecta la vida marina. Además, la identificación actual de embarcaciones depende de la información que los barcos reportan sobre sí mismos, la cual puede ser inexacta o falsificada deliberadamente. Por eso se necesita una forma confiable y segura de identificar características de las embarcaciones.",
      },
      {
        heading: "Cómo funciona",
        steps: [
          "Grabaciones: audio submarino de cinco motores de embarcación (cuatro motores fueraborda de combustión de 3,6 a 18 hp y uno eléctrico), divididos por grabación para que ningún archivo aparezca tanto en entrenamiento como en prueba",
          "Huellas sonoras: cada clip de 10 segundos se filtra y se convierte en MFCC, un resumen compacto de cómo suena el motor",
          "Modelos pequeños frente a grandes: se comparan modelos ligeros (regresión logística, k vecinos más cercanos, bosque aleatorio) con una red neuronal basada en YAMNet de Google; la pequeña regresión logística de 1 KB igualó a la red de 3,2 MB con un 92 % de precisión",
        ],
      },
      {
        heading: "Resultados reales",
        list: [
          "Aceptado para publicación por IEEE.",
          "92 % de precisión en pruebas al clasificar cinco motores de embarcación (cuatro motores fueraborda de combustión y uno eléctrico) a partir de audio submarino.",
          "Un modelo de regresión logística de 1 KB igualó a una red neuronal de 3,2 MB: unas 3.000 veces más pequeño y adecuado para sensores oceánicos de bajo consumo.",
        ],
      },
    ],
  },
  "Stress management system": {
    label: "Investigación en procesamiento digital de señales",
    title: "Hacia un sistema para smartphone con control de calidad para intervención musical consciente del estrés",
    description:
      "Diseñé un sistema que funciona solo con el teléfono: lee las señales cardíacas a través de la cámara, verifica la calidad de la señal, detecta el estrés con un modelo ligero y responde con música, para que el apoyo contra el estrés no dependa de dispositivos portátiles costosos.",
    sections: [
      {
        heading: "Por qué importa",
        text: "El 37 % de los adultos en el mundo reporta un estrés significativo, pero la mayoría de los sistemas de monitoreo del estrés dependen de dispositivos portátiles costosos e incómodos. La música es una forma comprobada de reducir el estrés, así que estudié si el teléfono que las personas ya llevan consigo podría detectar el estrés y responder con la música que aman.",
      },
      {
        heading: "Cómo funciona",
        steps: [
          "Control de calidad: un bosque aleatorio evalúa clips de 10 segundos de señal cardíaca captada con la cámara del smartphone, usando 32 características de forma de onda, frecuencia y latidos",
          "Frecuencia cardíaca: un modelo Extra Trees estima los latidos por minuto a partir de los clips que pasan el control",
          "Estrés: un clasificador ligero etiqueta ventanas de 60 segundos de señal cardíaca como calma o estrés",
          "Música: recomienda la música propia del oyente, a partir de la replicación de un estudio de recuperación con música de 80 personas",
        ],
      },
      {
        heading: "Resultados reales",
        list: [
          "Aceptado para publicación por IEEE.",
          "94 % de precisión al distinguir estados de calma y estrés en datos de señal cardíaca de muñeca.",
          "Frecuencia cardíaca a partir de video de la cámara del smartphone con un error promedio de 6,5 BPM, con un control de calidad que descarta grabaciones inutilizables con un 78 % de precisión.",
          "Repliqué un estudio musical publicado, que confirmó que la música elegida por el oyente mejoró la recuperación del estrés en 1,05 puntos y el nerviosismo en 1,30 puntos frente a un control con radio.",
          "Cada componente se validó por separado; el siguiente paso es un estudio completo con participantes reales.",
          "Solicitud de patente de EE. UU. en trámite n.º 19/858,559 · Quality-Gated Physiological Feedback and Adaptive Music Intervention · noviembre de 2026",
        ],
      },
    ],
  },
  "UC San Diego COSMOS research": {
    label: "Investigación en procesamiento digital de señales · Líder de equipo",
    title: "Interpolación musical en UC San Diego",
    description:
      "Creé un programa que mezcla los sonidos de dos instrumentos y produce un solo resultado que se percibe como ambos instrumentos combinados.",
    sections: [
      {
        heading: "Por qué importa",
        text: "La mayoría de las estaciones de trabajo de audio digital y los instrumentos tradicionales limitan a los creadores a sonidos específicos, lo que restringe su expresividad. El morphing tímbrico permite diseñar sonidos híbridos interpolando entre instrumentos.",
      },
      {
        heading: "Objetivo del proyecto",
        text: "Fusionar los parámetros de un saxofón y una viola en un solo instrumento.",
      },
      {
        heading: "Cómo funciona",
        steps: [
          "Grabar notas La4 analógicas y analizarlas en Audacity",
          "Trasladar las características analógicas a osciladores de Pure Data",
          "Sintetizar versiones digitales de los instrumentos originales",
          "Interpolar los parámetros para crear el instrumento híbrido",
        ],
      },
      {
        heading: "Lo que creamos",
        list: [
          "Analizamos las señales analógicas sin procesar de notas La4 en Audacity, graficando el espectro para estudiar las frecuencias y usando espectrogramas para captar cómo cambia el sonido con el tiempo.",
          "Trasladamos esas características a osciladores de Pure Data y sintetizamos versiones digitales del saxofón y la viola, modelando sus envolventes de amplitud y sus armónicos.",
          "Añadimos importaciones de archivos de texto que se asignan directamente a los osciladores en Pure Data.",
          "Mezclamos los dos instrumentos con interpolación: lineal para los tiempos de sostenimiento y liberación, y logarítmica para los tiempos de ataque, las frecuencias y las amplitudes.",
        ],
      },
      {
        heading: "Resultados reales",
        list: ["Obtuve una sólida carta de recomendación de mi profesor de UC San Diego."],
      },
    ],
  },
  Hinkal: {
    label: "Desarrollo de software",
    title: "Pasante de ingeniería de software en Hinkal",
    footnote: "Verano y otoño de 2026",
    description:
      "Hinkal es una startup que desarrolla un protocolo universal de privacidad y cumplimiento normativo diseñado para pagos, intercambios y liquidaciones de activos on-chain en blockchains públicas. Allí, diseñé y desarrollé interfaces que hacen accesibles las transacciones seguras en una amplia variedad de redes.",
    sections: [
      {
        heading: "Lo que hice",
        list: [
          "Desarrollé funciones para usuarios y resolví problemas de conexión con aplicaciones descentralizadas y billeteras de criptomonedas mediante interfaces adaptables.",
          "Desarrollé y gestioné conexiones de MongoDB junto con ingenieros sénior para resolver errores de creación de cuentas y mejorar el registro.",
          "Presenté modelos de difusión y modelos World Action de robótica, sus marcos técnicos y casos de uso al director ejecutivo y al director de tecnología.",
          "Colaboré de forma interfuncional con ingenieros sénior y gerentes de producto en el desarrollo full-stack centrado en la seguridad.",
        ],
      },
      {
        heading: "Reconocimiento",
        list: ["Sólida recomendación del director ejecutivo: “impresionante”, “amable, respetuoso, dispuesto a ayudar a sus compañeros” y “gran potencial de liderazgo”."],
      },
    ],
  },
  "Hey, Blue!": {
    label: "Desarrollo de software",
    title: "Pasante de ingeniería de software en Hey, Blue!",
    footnote: "Primavera de 2026",
    description:
      "Colaboré con pequeños equipos remotos de pasantes de todo Estados Unidos para desarrollar nuevas versiones de la plataforma móvil de Hey, Blue! Contribuí con funciones móviles para prototipos de seguimiento de eventos e impacto, ayudando a los residentes a descubrir eventos comunitarios locales.",
    sections: [
      {
        heading: "Lo que creé",
        list: [
          "Colaboré en pequeños grupos ágiles de pasantes de todo EE. UU. para programar nuevas versiones de la plataforma móvil y planificar de forma eficaz en entornos remotos.",
          "Desarrollé funciones móviles junto con equipos de pasantes para prototipos de seguimiento de eventos e impacto, ayudando a los residentes a descubrir eventos comunitarios locales.",
        ],
      },
    ],
  },
  "Compass Lessons": {
    label: "Desarrollo de software",
    title: "Pasante de desarrollo UI/UX en Compass Lessons",
    description:
      "Compass Lessons ayuda a empresas de salud a convertir desafíos complejos en estrategias prácticas y centradas en las personas que mejoran los resultados clínicos y económicos. Durante dos meses, creé un prototipo de chatbot para el sitio web de la empresa que amplió su alcance a socios de tecnología médica y salud digital en todo el mundo.",
    sections: [
      {
        heading: "Lo que creé",
        list: [
          "Entregué un prototipo funcional para el alcance global a socios de tecnología médica en un plazo ajustado de cuatro semanas.",
          "Desarrollé la arquitectura back-end del chatbot e implementé un asistente virtual para consultas de clientes en el sitio web.",
          "Convertí un modelo de negocio complejo en funciones UI/UX simplificadas para el equipo de pasantes de front-end.",
        ],
      },
      {
        heading: "Reconocimiento",
        list: [
          "Sólida recomendación del director ejecutivo: reconocido por su “ingenio e iniciativa poco comunes” y su “enfoque autosuficiente” | elogiado por su “pensamiento estratégico y ejecución técnica”, que “ayudaron a sentar la base digital” de la empresa | descrito como “un solucionador de problemas con los pies en la tierra”, con una “madurez y ambición poco comunes en estudiantes de secundaria”.",
        ],
      },
    ],
  },
  Academics: {
    label: "Académico",
    title: "California High School, promoción 2028",
    description: "GPA: 4,13 ponderado / 3,93 no ponderado. Cursos que incluyen:",
    highlights: ["AP Cálculo", "AP Informática", "AP Física", "Ingeniería"],
  },
  "UC San Diego COSMOS": {
    label: "Programa de verano",
    title: "UC San Diego COSMOS: música y matemáticas",
    description:
      "Estudié procesamiento digital de señales, análisis de Fourier y transformación del sonido usando programación gráfica y sistemas embebidos.",
  },
  "UC Berkeley Fundamentals of Engineering": {
    label: "Programa de verano",
    title: "Programa de Fundamentos de Ingeniería de UC Berkeley",
    description:
      "Simulé la construcción de un puente en MATLAB, estudié termodinámica mediante el diseño de un motor Stirling y construí un prototipo con servomotor.",
  },
  Piano: {
    sections: [{ heading: "Interpretación y composición", list: ["Pianista principal de la banda de jazz de mi escuela; recibí un premio a la excelencia en 2025.", "Compongo música MIDI original que combina estilos modernos y clásicos."] }],
    label: "Música",
    title: "Piano competitivo: Carnegie Hall, Stanford y más",
    description:
      "El piano me ha regalado momentos inolvidables, desde una presentación solista ganadora en Carnegie Hall para The Royal Foundation hasta premios en las competencias International Youth Music, Berlin Grand Prize Virtuoso, San Francisco International Innovative, Special Venue Music en la Universidad de Stanford y Global Genius Music.\n\nEstoy agradecido con cada maestro y cada público que los hicieron posibles.",
  },
  Tennis: {
    label: "Deportes",
    title: "Tenis universitario (varsity)",
    description:
      "Fui nombrado MVP de mi equipo junior varsity tras una temporada invicta, llevando al equipo a su primera temporada sin derrotas en 10 años. Después jugué como n.º 6 en el equipo varsity de mi escuela.",
    footnote: "Estoy agradecido con mis entrenadores y compañeros por cada partido que compartimos.",
  },
  "Down Syndrome Connection": {
    label: "Voluntariado · Musicoterapia",
    title: "Voluntario de musicoterapia, Down Syndrome Connection of the Bay Area",
    description:
      "Soy voluntario en sesiones de musicoterapia en Down Syndrome Connection of the Bay Area, una organización sin fines de lucro de Danville que apoya a personas con síndrome de Down y a sus familias.",
  },
  "Disable the Difference": {
    label: "Voluntariado · Mentoría",
    title: "Compañero de niños neurodiversos, Disable the Difference",
    description:
      "Soy compañero y enseño inglés o historia a niños neurodiversos con Disable the Difference, una organización sin fines de lucro que ofrece programas gratuitos y amistad a jóvenes con discapacidades intelectuales y del desarrollo.",
  },
};
