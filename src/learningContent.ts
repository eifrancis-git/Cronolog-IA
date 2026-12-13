type KeyPoint = [label: string, description: string];

export type LessonTopic = {
  title: string;
  intro?: string;
  points?: KeyPoint[];
  note?: KeyPoint;
  feature?: string;
};

type Lesson = {
  label: string;
  title: string;
  lead: string;
  topics: LessonTopic[];
  source: string;
};

export const lessons: Lesson[] = [
  {
    label: "Qué es la IA",
    title: "¿Qué es la inteligencia artificial?",
    lead: "Qué puede hacer un sistema de IA y cómo obtiene sus resultados.",
    source: "OCDE, 2024; Russell y Norvig, 2020; Goodfellow et al., 2016; Miao y Holmes, 2023.",
    topics: [
      {
        title: "Definición",
        points: [
          [
            "Campo de la informática",
            "Desarrolla sistemas que reconocen patrones, predicen o generan contenido.",
          ],
          [
            "De la entrada al resultado",
            "Según la OCDE, estos sistemas infieren resultados a partir de entradas y objetivos. Sus salidas pueden afectar entornos físicos o virtuales.",
          ],
          [
            "No es una sola herramienta",
            "Sus capacidades dependen del diseño, los datos, el contexto y la supervisión.",
          ],
        ],
        note: [
          "Una respuesta no es conciencia",
          "Una salida convincente no prueba comprensión, experiencia ni criterio propio.",
        ],
      },
      {
        title: "Características y capacidades frecuentes",
        points: [
          ["Análisis de datos", "Procesa números, textos, imágenes o sonidos."],
          ["Reconocimiento de patrones", "Identifica semejanzas, regularidades o anomalías."],
          [
            "Predicción y clasificación",
            "Estima resultados o asigna categorías, como «correo no deseado».",
          ],
          ["Procesamiento del lenguaje", "Analiza o genera lenguaje oral y escrito."],
          ["Recomendación", "Sugiere recursos o acciones según datos y criterios."],
          ["Generación", "Produce texto, imágenes, audio, video o código."],
          ["Adaptación", "Algunos sistemas se ajustan al entrenarse; otros siguen reglas fijas."],
        ],
        note: [
          "No todas hacen lo mismo",
          "Un clasificador no tiene por qué generar contenido ni adaptarse en tiempo real.",
        ],
      },
      {
        title: "Cómo funciona un sistema de IA",
        points: [
          ["Entrenamiento", "Ajusta el modelo con datos."],
          ["Inferencia", "Usa el modelo ajustado ante una entrada nueva."],
        ],
        feature: "steps",
        note: [
          "Ejemplo: practicar fracciones",
          "La IA sugiere ejercicios a partir de errores. El docente identifica la dificultad y decide cómo apoyar.",
        ],
      },
      {
        title: "IA basada en reglas, predictiva y generativa",
        points: [
          ["Reglas", "Sigue instrucciones definidas por especialistas."],
          ["Predictiva", "Estima una clase, una probabilidad o un valor."],
          ["Generativa", "Crea contenido según patrones aprendidos e instrucciones."],
        ],
        note: [
          "Pueden combinarse",
          "Un sistema puede reunir generación, búsqueda y clasificación.",
        ],
      },
    ],
  },
  {
    label: "Línea de tiempo",
    title: "Línea de tiempo y evolución de la IA",
    lead: "Desde mediados del siglo XX, la IA ha alternado avances y etapas de menor inversión.",
    source:
      "Russell y Norvig, 2020; McCarthy et al., 1955; Krizhevsky et al., 2012; OpenAI, 2022; Anthropic, 2023.",
    topics: [
      {
        title: "Explora los hitos",
        intro: "Selecciona un hito para leer su aporte y consultar la fuente.",
        feature: "timeline",
      },
      {
        title: "Cómo interpretar la cronología",
        points: [
          [
            "Inviernos de la IA",
            "Disminuyeron el interés y la inversión cuando no se cumplieron las expectativas.",
          ],
          ["Dartmouth", "La propuesta es de 1955; el encuentro, de 1956."],
          ["AlexNet", "Impulsó el aprendizaje profundo en 2012; no lo inventó."],
          ["ChatGPT", "Popularizó el acceso conversacional en 2022; la IA generativa ya existía."],
          ["Claude", "Anthropic presentó su asistente conversacional en 2023."],
        ],
      },
    ],
  },
  {
    label: "Conceptos fundamentales",
    title: "Conceptos fundamentales de la IA",
    lead: "De los datos y algoritmos a los modelos de lenguaje.",
    source:
      "Mitchell, 1997; Goodfellow et al., 2014 y 2016; LeCun et al., 2015; Vaswani et al., 2017; Jurafsky y Martin, 2024; Miao y Holmes, 2023.",
    topics: [
      {
        title: "Algoritmos, datos y modelos",
        points: [
          ["Algoritmo", "Conjunto finito de pasos ordenados para resolver una tarea."],
          ["Datos", "Ejemplos o registros que utiliza un sistema."],
          ["Modelo", "Estructura que procesa entradas y produce resultados."],
          ["Parámetros", "Valores internos que se ajustan durante el entrenamiento."],
        ],
        note: [
          "Importa a quién representan los datos",
          "Si faltan variedades lingüísticas en los ejemplos, el sistema puede interpretar peor ciertas respuestas.",
        ],
      },
      {
        title: "Machine Learning: aprendizaje automático",
        intro: "Aprende patrones de los datos sin programar una regla para cada caso.",
        points: [
          ["Supervisado", "Aprende de ejemplos con una respuesta esperada."],
          ["No supervisado", "Busca grupos o patrones sin etiquetas."],
          ["Autosupervisado", "Obtiene señales de los propios datos."],
          ["Por refuerzo", "Aprende mediante recompensas o penalizaciones."],
        ],
        note: [
          "En el aula",
          "Una sugerencia automática de práctica necesita revisión docente; no debe etiquetar al estudiante.",
        ],
      },
      {
        title: "Deep Learning: aprendizaje profundo",
        points: [
          [
            "Varias capas",
            "Las redes transforman la información para detectar rasgos de imágenes, audio o texto.",
          ],
          [
            "En la práctica",
            "Suele demandar datos y cómputo. Puede apoyar la transcripción, aunque la precisión varía con el audio, el idioma y el acento.",
          ],
        ],
      },
      {
        title: "Redes neuronales artificiales",
        points: [
          ["Conexiones", "Unidades matemáticas reciben, transforman y transmiten valores."],
          [
            "Ajuste",
            "El entrenamiento cambia el peso de las conexiones. La red no reproduce un cerebro biológico.",
          ],
        ],
      },
      {
        title: "Modelos de lenguaje: modelos estadísticos, NLM y LLM",
        points: [
          ["Estadísticos", "Estiman probabilidades con frecuencias observadas, como los n-gramas."],
          ["NLM · modelos neuronales", "Usan redes para captar relaciones de contexto."],
          [
            "LLM · grandes modelos de lenguaje",
            "Usan grandes corpus y muchos parámetros. Pueden resumir o traducir, pero también inventar referencias.",
          ],
        ],
        note: [
          "¿Qué significa SLM?",
          "También puede significar «modelo pequeño de lenguaje»; no lo confundas con la familia estadística clásica.",
        ],
      },
      {
        title: "Inteligencia artificial generativa",
        points: [
          ["Qué genera", "Texto, imágenes, audio, video o código a partir de patrones aprendidos."],
          [
            "Cómo se construye",
            "Puede usar Transformer, difusión o redes generativas adversarias. No toda IA generativa es un modelo de lenguaje.",
          ],
        ],
        note: ["El prompt orienta", "Una instrucción clara ayuda, pero no garantiza exactitud."],
      },
    ],
  },
  {
    label: "IA generativa en el aula",
    title: "IA generativa y modelos de lenguaje en el aula",
    lead: "Usa la respuesta como punto de partida: contrástala y revisa lo que aporta.",
    source: "Miao y Holmes, 2023.",
    topics: [
      {
        title: "Usos posibles con estudiantes",
        points: [
          ["Explorar", "Pide ejemplos y compáralos con materiales de clase."],
          ["Practicar idiomas", "Simula conversaciones y revisa vocabulario."],
          ["Escribir", "Mejora borradores sin delegar la autoría."],
          ["Estudiar", "Crea preguntas o tarjetas y verifica las respuestas."],
          ["Acceder", "Prueba subtítulos, reformulación o lectura en voz alta."],
        ],
      },
      {
        title: "Usos posibles para docentes",
        points: [
          ["Planificar", "Esboza objetivos, secuencias y preguntas."],
          ["Adaptar", "Ajusta lecturas y ejercicios al grupo."],
          ["Preparar materiales", "Crea borradores de ejemplos, rúbricas y listas de cotejo."],
          ["Retroalimentar", "Usa sugerencias iniciales; conserva el juicio docente."],
          ["Formarse", "Compara propuestas y verifica las fuentes."],
        ],
      },
      {
        title: "Cómo formular un prompt con intención pedagógica",
        intro: "Indica rol, tarea, contexto, destinatario, formato y límites.",
        feature: "prompt",
        note: [
          "Antes de aplicar",
          "Revisa exactitud, pertinencia, edad, accesibilidad y viabilidad.",
        ],
      },
      {
        title: "Tres retos: evaluación, dependencia y validación",
        points: [
          [
            "Evaluación",
            "Pide borradores o defensa de decisiones. Aclara cuándo se permite la IA y cómo se declara.",
          ],
          ["Dependencia", "Contrasta citas y enlaces con fuentes independientes."],
          ["Validación", "Comprueba edad, privacidad, accesibilidad, sesgos, costos y currículo."],
        ],
      },
    ],
  },
  {
    label: "IA y educación",
    title: "Vinculación de la IA con la educación",
    lead: "El objetivo pedagógico va primero; la herramienta viene después.",
    source:
      "Miao et al., 2021 y 2024; Miao y Holmes, 2023; Miao y Cukurova, 2024; UNESCO, 2019 y 2021.",
    topics: [
      {
        title: "Qué se entiende por IA en educación",
        points: [
          ["Ámbitos", "Enseñanza, aprendizaje, evaluación, investigación y gestión."],
          [
            "Herramientas",
            "Tutores, sistemas adaptativos y asistentes generativos. Una página que solo muestra información no es necesariamente IA.",
          ],
        ],
      },
      {
        title: "Cómo puede ayudar a los estudiantes",
        points: [
          ["Comprender y practicar", "Explora ejemplos, ejercicios y retroalimentación."],
          ["Ganar autonomía", "Formula preguntas y evalúa distintas respuestas."],
          ["Acceder", "Prueba subtítulos, voz a texto o traducción según la necesidad."],
        ],
      },
      {
        title: "Cómo puede ayudar a los docentes",
        points: [
          ["Materiales", "Prepara y adapta planes, actividades y rúbricas."],
          [
            "Evaluación",
            "Detecta patrones para revisarlos, sin convertir datos incompletos en diagnósticos.",
          ],
          ["Formación", "Explora estrategias didácticas y compara propuestas."],
        ],
        note: [
          "Decisiones de alto impacto",
          "No delegues calificaciones u otras decisiones importantes a una puntuación automática.",
        ],
      },
      {
        title: "El rol de la IA: complementar, no sustituir",
        points: [
          ["El docente orienta", "Define objetivos, acompaña y evalúa."],
          ["El estudiante participa", "Pregunta, analiza, crea y reflexiona."],
          ["Las personas deciden", "Prioriza derechos, equidad e inclusión."],
        ],
      },
      {
        title: "¿Utilizar IA equivale a no hacer nada?",
        points: [
          ["Uso pasivo", "Copiar sin examinar reduce la práctica."],
          ["Uso activo", "Comparar fuentes y justificar cambios hace visible el razonamiento."],
        ],
        note: [
          "Actividad: efecto invernadero",
          "Contrasta una explicación generada con un texto científico. Corrígela y justifica los cambios.",
        ],
      },
      {
        title: "Competencias que deben desarrollarse",
        points: [
          [
            "Docentes",
            "UNESCO reúne 15 competencias: principios centrados en las personas, ética, fundamentos, pedagogía y desarrollo profesional.",
          ],
          [
            "Estudiantes",
            "UNESCO reúne 12 competencias: principios centrados en las personas, ética, técnicas, aplicaciones y diseño.",
          ],
          [
            "En la práctica",
            "Alfabetización digital, criterio ético, pensamiento crítico, creatividad, colaboración y nociones de datos y algoritmos.",
          ],
        ],
      },
    ],
  },
  {
    label: "Herramientas y plataformas",
    title: "Herramientas y plataformas para la educación",
    lead: "Son ejemplos, no recomendaciones. Verifica acceso, edad mínima y funciones en los sitios oficiales.",
    source: "Sitios y páginas de ayuda oficiales citados en el documento.",
    topics: [
      { title: "Asistentes conversacionales de propósito general", feature: "tools-0" },
      { title: "Investigación y trabajo con fuentes", feature: "tools-1" },
      { title: "Diseño y creación de contenidos", feature: "tools-2" },
      { title: "Educación y aprendizaje", feature: "tools-3" },
      {
        title: "Criterios para seleccionar una herramienta",
        feature: "criteria",
        note: ["Decide en contexto", "La lista orienta la revisión; no certifica la herramienta."],
      },
    ],
  },
  {
    label: "Beneficios y desafíos",
    title: "Beneficios y desafíos de la IA en la educación",
    lead: "Los beneficios dependen de la actividad, las herramientas y la supervisión.",
    source: "Miao y Holmes, 2023; UNESCO, 2021 y 2025.",
    topics: [
      {
        title: "Beneficios potenciales y condiciones",
        intro: "Selecciona un beneficio y compáralo con su precaución.",
        feature: "benefits",
      },
      {
        title: "Principales desafíos",
        points: [
          ["Errores", "Verifica afirmaciones y citas."],
          ["Sesgos", "Identifica estereotipos y grupos poco representados."],
          ["Privacidad", "No compartas datos de menores en herramientas no autorizadas."],
          ["Brecha digital", "Considera conectividad, dispositivos y costos."],
          ["Dependencia", "Conserva tiempo para leer, escribir y resolver sin ayuda."],
          ["Autoría", "Declara el uso de IA y respeta fuentes y licencias."],
          ["Responsabilidad", "Aclara límites y quién responde por el resultado."],
          ["Impacto ambiental", "Entrenar y operar sistemas puede consumir energía y materiales."],
        ],
      },
      {
        title: "Pautas para un uso responsable",
        points: [
          ["Verifica", "Contrasta la información con fuentes originales."],
          ["Protege", "Usa solo plataformas autorizadas para datos escolares."],
          ["Declara", "Explica para qué utilizaste IA."],
          ["Supervisa", "Mantén el control humano sobre las decisiones."],
          ["Pide evidencias", "Que el estudiante explique y justifique."],
          ["Evalúa", "Revisa edad, accesibilidad, sesgos y condiciones."],
          ["Ofrece alternativas", "Incluye a quienes no pueden usar la herramienta."],
        ],
      },
    ],
  },
  {
    label: "Futuro de la IA",
    title: "El futuro de la IA en la educación",
    lead: "Son escenarios posibles, no promesas de mejores aprendizajes.",
    source: "UNESCO, 2025 y 2026; Miao y Cukurova, 2024; Valentini, 2026.",
    topics: [
      {
        title: "Tendencias que pueden desarrollarse",
        points: [
          ["Tutores virtuales", "Ofrecen pistas para razonar, no solo respuestas."],
          ["Aprendizaje adaptativo", "Ajusta la práctica con datos pertinentes y revisión humana."],
          [
            "Aulas con recursos inteligentes",
            "Usa analítica y accesibilidad sin recopilar datos de más.",
          ],
          ["Contenido multimodal", "Combina texto, imagen, audio, video y simulaciones."],
          ["Evaluación de procesos", "Da espacio a portafolios, debates y borradores."],
          ["Gestión", "Analiza información sin automatizar decisiones de alto impacto."],
        ],
      },
      {
        title: "Nuevas competencias de los estudiantes",
        points: [
          ["Alfabetización en IA", "Comprender capacidades, entrenamiento, límites y riesgos."],
          [
            "Ciudadanía digital",
            "Verificar fuentes, proteger datos y colaborar con criterio ético.",
          ],
        ],
      },
      {
        title: "Transformación del rol docente",
        points: [
          ["Seleccionar y diseñar", "Evalúa materiales y diseña experiencias."],
          ["Mediar y decidir", "Acompaña al grupo y decide cuándo conviene trabajar sin IA."],
        ],
      },
      {
        title: "Perspectivas para América Latina y el Caribe",
        intro:
          "UNESCO IESALC estudió 200 instituciones de educación superior de 19 países. Los datos corresponden a esa muestra.",
        feature: "region",
        points: [
          ["Adopción y planificación", "Acceder a IA no garantiza mejores aprendizajes."],
          [
            "Prioridades",
            "Formación, infraestructura, privacidad, políticas y materiales en lenguas locales.",
          ],
          [
            "Observatorio de UNESCO",
            "Vincula instituciones para generar evidencia y fortalecer capacidades.",
          ],
        ],
      },
    ],
  },
  {
    label: "Glosario y recursos",
    title: "Recursos para seguir aprendiendo",
    lead: "Busca un concepto o explora los materiales recomendados.",
    source:
      "UNESCO; Universidad de Helsinki y MinnaLearn; Microsoft Learn; OCDE; Stanford HAI; UNESCO IESALC; BID.",
    topics: [
      { title: "Glosario básico", feature: "glossary" },
      { title: "Videos y materiales audiovisuales", feature: "resources-0" },
      { title: "Cursos gratuitos o con acceso abierto", feature: "resources-1" },
      { title: "Organizaciones y centros de referencia", feature: "resources-2" },
    ],
  },
];

export const quizQuestions = [
  {
    question: "Un modelo ya entrenado clasifica una imagen nueva. ¿Qué está ocurriendo?",
    options: ["Entrenamiento", "Etiquetado de datos", "Inferencia"],
    correct: 2,
    explanation:
      "La inferencia usa el modelo entrenado para producir un resultado ante una entrada nueva.",
  },
  {
    question: "¿Qué aportó AlexNet en 2012?",
    options: [
      "Impulsó el auge del aprendizaje profundo.",
      "Inventó el aprendizaje profundo.",
      "Popularizó los asistentes conversacionales.",
    ],
    correct: 0,
    explanation:
      "AlexNet hizo avanzar el reconocimiento de imágenes con técnicas de aprendizaje profundo que ya existían.",
  },
  {
    question: "¿Cuál de estas instrucciones aporta más contexto pedagógico?",
    options: [
      "Haz una actividad rápida.",
      "Diseña una actividad de 30 minutos sobre el ciclo del agua para sexto grado.",
      "Dame una respuesta que suene convincente.",
    ],
    correct: 1,
    explanation: "Indicar el tema, la duración y el destinatario ayuda a orientar el resultado.",
  },
  {
    question: "¿Qué acción muestra un uso crítico de la IA en clase?",
    options: [
      "Copiar una explicación sin comprobarla.",
      "Aceptar una cita porque parece académica.",
      "Contrastar la explicación con una fuente y justificar los cambios.",
    ],
    correct: 2,
    explanation: "Verificar y justificar los cambios hace visible el razonamiento del estudiante.",
  },
  {
    question: "¿Qué conviene hacer con datos personales del alumnado?",
    options: [
      "Usar solo herramientas autorizadas para tratar datos escolares.",
      "Pegarlos en cualquier asistente gratuito.",
      "Compartirlos si el asistente devuelve una respuesta útil.",
    ],
    correct: 0,
    explanation:
      "Protege la privacidad: no compartas datos personales en herramientas no autorizadas.",
  },
];

export const steps: KeyPoint[] = [
  [
    "Definir el objetivo",
    "Identifica la tarea: reconocer objetos, clasificar textos, predecir, recomendar o generar.",
  ],
  [
    "Preparar los datos",
    "Organiza información pertinente, representativa, actualizada y de uso legítimo.",
  ],
  [
    "Entrenar o configurar",
    "Ajusta parámetros con ejemplos o configura reglas y conocimientos según el método.",
  ],
  [
    "Probar y evaluar",
    "Usa datos o situaciones no vistos en el entrenamiento y revisa rendimiento, sesgos, errores y seguridad.",
  ],
  [
    "Inferir y obtener un resultado",
    "Una entrada nueva produce una clasificación, predicción, recomendación o contenido.",
  ],
  [
    "Supervisar y mejorar",
    "Personas responsables comprueban si la salida es correcta, justa y útil. El modelo no necesariamente se reentrena después de usarlo.",
  ],
];

export const promptParts: KeyPoint[] = [
  ["Rol", "Actúa como asistente de planificación para un docente."],
  ["Tarea", "Diseña una actividad de 30 minutos sobre el ciclo del agua."],
  ["Contexto", "Usa materiales de bajo costo e incluye una actividad colaborativa."],
  ["Destinatario", "La actividad es para sexto grado. Usa lenguaje claro."],
  [
    "Formato",
    "Incluye un objetivo observable, tres preguntas de pensamiento crítico y una forma de evaluación formativa.",
  ],
  [
    "Límites",
    "No inventes referencias. Señala qué aspectos debe verificar el docente antes de aplicar la actividad.",
  ],
];

export const criteria: KeyPoint[] = [
  ["Propósito pedagógico", "Sé qué aprendizaje o necesidad atiende la herramienta."],
  ["Calidad", "Comprobé precisión, actualidad y pertinencia para el grupo."],
  [
    "Privacidad y seguridad",
    "Revisé qué datos recoge, para qué, por cuánto tiempo y quién accede.",
  ],
  [
    "Accesibilidad y equidad",
    "Consideré conectividad, dispositivos, idioma, discapacidad, costo y alternativas no digitales.",
  ],
  [
    "Transparencia y responsabilidad",
    "Conozco los límites y quién revisa y responde por las decisiones.",
  ],
  [
    "Adecuación curricular",
    "Confirmé que favorece los objetivos de la asignatura sin distraer del aprendizaje.",
  ],
];

export const benefits: [string, string, string][] = [
  [
    "Personalización",
    "Explicaciones, ejemplos o actividades con distintos niveles de dificultad.",
    "Los ajustes pueden ser incorrectos o etiquetar al estudiante con datos incompletos. El docente verifica y complementa.",
  ],
  [
    "Retroalimentación",
    "Preguntas, comentarios iniciales y práctica de ejercicios con rapidez.",
    "El sistema no detecta todos los errores ni entiende siempre el razonamiento. No debe ser la única base de evaluación.",
  ],
  [
    "Accesibilidad",
    "Subtítulos, transcripción, lectura, traducción y reformulación de materiales.",
    "Prueba la herramienta con sus usuarios: puede fallar con acentos, lenguas indígenas, variantes del español o necesidades específicas.",
  ],
  [
    "Apoyo docente",
    "Borradores de planes, rúbricas, ejemplos y recursos.",
    "Reserva tiempo de revisión y evita materiales que ignoren el contexto sociocultural.",
  ],
  [
    "Investigación",
    "Exploración de temas, localización de fuentes y resumen de textos.",
    "Una referencia puede ser inventada o dudosa. Rastrea los documentos originales y comprueba las perspectivas omitidas.",
  ],
  [
    "Creatividad",
    "Exploración de ideas, prototipos y alternativas para un problema.",
    "El uso mecánico puede reducir la elaboración propia, la perseverancia y la resolución autónoma.",
  ],
];

export const glossary: KeyPoint[] = [
  [
    "Algoritmo",
    "Secuencia finita y ordenada de instrucciones para realizar una tarea o resolver un problema.",
  ],
  [
    "Aprendizaje automático (Machine Learning)",
    "Métodos para identificar patrones en datos y mejorar el desempeño de un sistema en una tarea.",
  ],
  [
    "Aprendizaje profundo (Deep Learning)",
    "Subcampo del aprendizaje automático que usa redes neuronales de múltiples capas.",
  ],
  ["Datos de entrenamiento", "Ejemplos o registros utilizados para ajustar un modelo."],
  [
    "Modelo",
    "Estructura computacional que produce resultados con parámetros, reglas o representaciones.",
  ],
  ["Parámetros", "Valores internos del modelo que se ajustan durante el entrenamiento."],
  ["Prompt", "Instrucción o conjunto de indicaciones que recibe un sistema generativo."],
  [
    "IA generativa",
    "Sistemas que pueden producir contenido nuevo, como texto, imágenes, audio, video o código.",
  ],
  ["LLM", "Modelo grande de lenguaje entrenado para procesar y generar secuencias lingüísticas."],
  [
    "Alucinación",
    "Respuesta que presenta información falsa, inventada o no sustentada como si fuera correcta.",
  ],
  [
    "Sesgo algorítmico",
    "Patrón de error o trato desigual ligado a los datos, al diseño o a cómo se implementa el sistema.",
  ],
  [
    "Alfabetización en IA",
    "Conocimientos, habilidades y actitudes para comprender, evaluar y usar IA de manera crítica y responsable.",
  ],
];

export const resources: [string, string, string][][] = [
  [
    [
      "7 minutos para comprender la IA · UNESCO",
      "Serie introductoria sobre IA, derechos humanos y apertura tecnológica.",
      "https://www.unesco.org/es/artificial-intelligence/resources",
    ],
    [
      "IA generativa y educación · UNESCO",
      "Materiales sobre oportunidades, riesgos, derechos y recomendaciones.",
      "https://www.unesco.org/es/artificial-intelligence",
    ],
    [
      "Presentación de Elements of AI · Helsinki y MinnaLearn",
      "Material introductorio audiovisual que acompaña el curso.",
      "https://www.elementsofai.com/es",
    ],
  ],
  [
    [
      "Elementos de IA · Helsinki y MinnaLearn",
      "Curso gratuito, en español y a ritmo propio. No exige matemáticas ni programación avanzadas.",
      "https://www.elementsofai.com/es",
    ],
    [
      "AI for Educators · Microsoft Learn",
      "Ruta para educadores sobre IA generativa, modelos de lenguaje, prompts, uso responsable y aplicaciones. La ruta consultada indica unas 4 h 11 min.",
      "https://learn.microsoft.com/en-us/training/paths/ai-education/",
    ],
    [
      "Global MOOC on the Ethics of AI · UNESCO y LG AI Research",
      "Curso gratuito y a ritmo propio según UNESCO, para estudiantes, profesionales e investigadores con nociones de IA. Ofrece más de 8 horas en 10 módulos sobre equidad, privacidad, transparencia, sostenibilidad y gobernanza. No es un curso específico de didáctica. Revisa en Coursera las condiciones de acceso y certificación.",
      "https://www.coursera.org/learn/global-mooc-on-the-ethics-of-ai",
    ],
  ],
  [
    [
      "UNESCO",
      "Documentos sobre IA, educación, ética, derechos y competencias.",
      "https://www.unesco.org/es/artificial-intelligence",
    ],
    ["OCDE", "Definiciones, estudios y análisis de políticas públicas.", "https://oecd.ai/"],
    [
      "Stanford HAI",
      "Investigación interdisciplinaria sobre impacto, gobernanza e IA centrada en las personas.",
      "https://hai.stanford.edu/",
    ],
    [
      "UNESCO IESALC",
      "Estudios de educación superior en América Latina y el Caribe.",
      "https://www.iesalc.unesco.org/",
    ],
    [
      "Banco Interamericano de Desarrollo",
      "Investigación regional sobre educación, tecnología y desigualdades.",
      "https://www.iadb.org/",
    ],
  ],
];
