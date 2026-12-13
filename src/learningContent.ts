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
  check?: { question: string; options: string[]; correct: number; explanation: string };
};

export const lessons: Lesson[] = [
  {
    label: "Qué es la IA",
    title: "¿Qué es la inteligencia artificial?",
    lead: "Distingue qué puede hacer un sistema de IA, cómo produce un resultado y por qué hacerlo bien no equivale a pensar como una persona.",
    source: "OCDE, 2024; Russell y Norvig, 2020; Goodfellow et al., 2016; Miao y Holmes, 2023.",
    topics: [
      {
        title: "Definición",
        intro:
          "La IA es un campo de la informática que desarrolla sistemas para tareas como reconocer patrones, interpretar lenguaje, clasificar información, predecir, recomendar o generar contenido. Según la OCDE, un sistema de IA se basa en máquinas e infiere, a partir de sus entradas y para objetivos explícitos o implícitos, cómo producir resultados que pueden influir en entornos físicos o virtuales.",
        points: [
          [
            "No es una sola herramienta",
            "Reúne métodos, modelos y sistemas distintos. Lo que cada uno puede hacer depende de su diseño, sus datos, el contexto y la supervisión.",
          ],
        ],
        note: [
          "Precisión conceptual",
          "Decir que la IA «piensa» o «aprende» es una abreviatura para describir operaciones computacionales. Una respuesta convincente no demuestra conciencia, experiencia, comprensión del contexto social ni criterio moral.",
        ],
      },
      {
        title: "Características y capacidades frecuentes",
        points: [
          [
            "Análisis de datos",
            "Procesa números, textos, imágenes o sonidos según el tipo de sistema.",
          ],
          [
            "Reconocimiento de patrones",
            "Identifica regularidades, semejanzas, relaciones o anomalías.",
          ],
          [
            "Predicción y clasificación",
            "Estima resultados probables o asigna elementos a categorías, como al filtrar correo no deseado.",
          ],
          [
            "Procesamiento del lenguaje",
            "Analiza o genera lenguaje oral y escrito sin que ello garantice comprensión humana.",
          ],
          [
            "Recomendación y apoyo a decisiones",
            "Sugiere recursos, rutas o acciones con datos y criterios definidos.",
          ],
          [
            "Generación de contenido",
            "Ciertos modelos producen textos, imágenes, audio, video o código a partir de instrucciones.",
          ],
          [
            "Adaptación",
            "Algunos modelos ajustan parámetros al entrenarse o cambian su respuesta según el contexto. Otros operan con reglas fijas.",
          ],
        ],
        note: [
          "No todas las capacidades van juntas",
          "Un clasificador puede no generar contenido y un sistema de reglas puede operar sin aprender de datos. Tampoco toda IA se adapta en tiempo real o actúa sin supervisión.",
        ],
      },
      {
        title: "Cómo funciona un sistema de IA",
        intro:
          "En aprendizaje automático, el entrenamiento ajusta el modelo con datos; la inferencia usa el modelo ya entrenado ante una entrada nueva. Recorre las etapas de un sistema típico:",
        feature: "steps",
        note: [
          "Ejemplo: practicar fracciones",
          "Un recomendador puede detectar errores frecuentes y sugerir ejercicios. La recomendación no diagnostica la causa: el docente revisa el trabajo, conversa con el estudiante y decide el apoyo.",
        ],
      },
      {
        title: "IA basada en reglas, predictiva y generativa",
        points: [
          [
            "Reglas o conocimiento",
            "Ejecuta instrucciones y relaciones definidas por especialistas, incluso sin aprender de grandes bases de datos.",
          ],
          [
            "Predictiva o discriminativa",
            "Estima una clase, probabilidad o valor: por ejemplo, clasifica un correo o detecta una posible anomalía.",
          ],
          [
            "Generativa",
            "Produce nuevas muestras de texto, imagen, audio, video o código según los patrones aprendidos y las instrucciones recibidas.",
          ],
        ],
        note: [
          "La distinción no es absoluta",
          "Predicción y generación pueden compartir técnicas de aprendizaje automático y profundo. Un sistema también puede combinar generación, búsqueda y clasificación.",
        ],
      },
    ],
    check: {
      question:
        "Un modelo ya entrenado recibe una imagen nueva y la clasifica. ¿Qué está ocurriendo?",
      options: ["Entrenamiento", "Inferencia"],
      correct: 1,
      explanation:
        "La inferencia usa el modelo que ya se ajustó para producir un resultado ante una entrada nueva.",
    },
  },
  {
    label: "Línea de tiempo",
    title: "Línea de tiempo y evolución de la IA",
    lead: "Su historia se construyó desde mediados del siglo XX con aportes matemáticos, lógicos, computacionales y científicos. No fue una sucesión lineal.",
    source: "Russell y Norvig, 2020; McCarthy et al., 1955; Krizhevsky et al., 2012; OpenAI, 2022.",
    topics: [
      {
        title: "Explora los 14 hitos",
        intro:
          "La cronología abarca desde la propuesta de Turing de 1950 hasta los marcos de competencias de UNESCO de 2024. Cada hito explica su aporte e indica la fuente.",
        feature: "timeline",
      },
      {
        title: "Cómo interpretar la cronología",
        points: [
          [
            "Los inviernos de la IA",
            "Cuando las capacidades no cumplieron las expectativas, hubo períodos de menor financiación e interés.",
          ],
          ["Dartmouth", "La propuesta se redactó en 1955; el encuentro se celebró en 1956."],
          [
            "AlexNet",
            "El trabajo de 2012 impulsó el aprendizaje profundo moderno, pero no lo inventó.",
          ],
          [
            "ChatGPT",
            "En 2022 popularizó el acceso conversacional a la IA generativa. La generación de contenido ya tenía antecedentes.",
          ],
        ],
        note: [
          "Una selección, no un inventario",
          "Los hitos ayudan a explicar cambios importantes, pero no representan todos los avances de la IA.",
        ],
      },
    ],
    check: {
      question: "¿Qué relación hay entre AlexNet y el aprendizaje profundo?",
      options: ["AlexNet lo inventó en 2012.", "AlexNet contribuyó a su auge moderno."],
      correct: 1,
      explanation:
        "AlexNet logró un avance decisivo en el reconocimiento de imágenes e impulsó el uso de técnicas de aprendizaje profundo que ya existían.",
    },
  },
  {
    label: "Conceptos fundamentales",
    title: "Conceptos fundamentales de la IA",
    lead: "De los datos al contenido generado: descubre qué significa cada término y en qué situaciones se aplica.",
    source:
      "Mitchell, 1997; Goodfellow et al., 2014 y 2016; LeCun et al., 2015; Vaswani et al., 2017; Jurafsky y Martin, 2024; Miao y Holmes, 2023.",
    topics: [
      {
        title: "Algoritmos, datos y modelos",
        points: [
          [
            "Algoritmo",
            "Secuencia finita y ordenada de pasos para resolver una tarea; puede servir para entrenar, analizar, buscar o producir resultados.",
          ],
          ["Datos", "Ejemplos o registros que el sistema recibe o utiliza."],
          [
            "Modelo y parámetros",
            "El modelo es una estructura computacional diseñada, configurada o entrenada. Los parámetros son valores internos ajustables durante el entrenamiento.",
          ],
        ],
        note: [
          "Ejemplo educativo",
          "Para reconocer respuestas escritas, hay que definir la tarea, reunir ejemplos representativos y evaluar distintas formas de expresión. Omitir variedades lingüísticas o contextos culturales puede perjudicar a ciertos grupos.",
        ],
      },
      {
        title: "Machine Learning: aprendizaje automático",
        intro:
          "Permite identificar patrones y mejorar en una tarea sin escribir una regla manual para cada caso. Sigue requiriendo programación, objetivos, datos y supervisión.",
        points: [
          [
            "Supervisado",
            "Aprende de ejemplos con respuesta esperada, como ejercicios previamente marcados como correctos o incorrectos.",
          ],
          [
            "No supervisado",
            "Busca agrupaciones sin etiquetas de respuesta, como patrones de interacción en una plataforma. Los grupos requieren una interpretación prudente.",
          ],
          [
            "Autosupervisado",
            "Extrae señales de entrenamiento de los propios datos; es importante en los grandes modelos de lenguaje.",
          ],
          [
            "Por refuerzo",
            "Aprende a elegir acciones con recompensas o penalizaciones en un entorno, como un juego.",
          ],
        ],
        note: [
          "Ejemplo educativo",
          "Una plataforma puede sugerir prácticas según los ejercicios que cuestan más. La ruta no debe convertirse en una etiqueta permanente y necesita revisión docente.",
        ],
      },
      {
        title: "Deep Learning: aprendizaje profundo",
        intro:
          "Es un subcampo del aprendizaje automático que utiliza redes neuronales con varias capas. Estas transforman progresivamente la información para reconocer características de imágenes, sonidos y textos. Suele requerir muchos datos, cómputo y entrenamiento adecuado.",
        note: [
          "Ejemplos",
          "Reconocimiento de voz, clasificación de imágenes, traducción y generación de contenido. En el aula puede apoyar subtítulos o transcripción, pero la precisión varía con el idioma, el acento y el audio.",
        ],
      },
      {
        title: "Redes neuronales artificiales",
        intro:
          "Son unidades matemáticas conectadas en capas. Reciben valores, realizan operaciones y transmiten resultados; el entrenamiento ajusta el peso de las conexiones. La analogía con el sistema nervioso no significa que la red sea un cerebro ni que reproduzca toda su biología.",
      },
      {
        title: "Modelos de lenguaje: modelos estadísticos, NLM y LLM",
        intro:
          "Estiman relaciones y probabilidades dentro de secuencias lingüísticas para procesar o generar texto.",
        points: [
          [
            "Estadísticos",
            "Estiman probabilidades a partir de frecuencias en corpus. Los n-gramas son un ejemplo clásico.",
          ],
          [
            "NLM · modelos neuronales",
            "Utilizan redes y representaciones numéricas de palabras o fragmentos para captar relaciones de contexto más complejas.",
          ],
          [
            "LLM · grandes modelos de lenguaje",
            "Son modelos neuronales entrenados con grandes corpus y muchos parámetros. Muchos usan Transformer y se ajustan para dialogar o seguir instrucciones. Pueden resumir o traducir, pero también inventar referencias o dar datos desactualizados.",
          ],
        ],
        note: [
          "¿Qué significa SLM?",
          "La sigla también se usa para small language models, es decir, modelos pequeños de lenguaje. Aquí usamos «modelos estadísticos» para nombrar la familia clásica sin confundirla con ese uso.",
        ],
      },
      {
        title: "Inteligencia artificial generativa",
        intro:
          "Produce texto, imágenes, audio, video o código a partir de patrones aprendidos y de entradas como instrucciones o ejemplos. Puede usar Transformer, modelos de difusión o redes generativas adversarias (GAN). Una IA que genera imágenes no tiene por qué ser un modelo de lenguaje.",
        note: [
          "El prompt orienta, no garantiza",
          "Un prompt es la instrucción dada al modelo. La claridad, el contexto, los datos, las restricciones y las capacidades del sistema influyen en la salida, pero no garantizan exactitud.",
        ],
      },
    ],
  },
  {
    label: "IA generativa en el aula",
    title: "IA generativa y modelos de lenguaje en el aula",
    lead: "Una explicación, un ejercicio o un borrador son puntos de partida. Lo importante es que quien aprende contraste la respuesta y construya su propio criterio.",
    source: "Miao y Holmes, 2023.",
    topics: [
      {
        title: "Usos posibles con estudiantes",
        points: [
          [
            "Explorar conceptos",
            "Pedir analogías o ejemplos y contrastarlos con materiales de clase.",
          ],
          [
            "Practicar idiomas",
            "Simular conversaciones, revisar vocabulario y comparar estructuras gramaticales.",
          ],
          [
            "Desarrollar la escritura",
            "Revisar claridad y estructura de borradores sin delegar la autoría.",
          ],
          ["Estudiar con preguntas", "Crear cuestionarios o tarjetas y verificar las respuestas."],
          [
            "Apoyar la accesibilidad",
            "Probar transcripción, lectura en voz alta, subtítulos o reformulación adecuados para la persona y la lengua.",
          ],
        ],
      },
      {
        title: "Usos posibles para docentes",
        points: [
          [
            "Planificación",
            "Esbozar objetivos, secuencias o preguntas que activen conocimientos previos.",
          ],
          ["Diferenciación", "Proponer lecturas y ejercicios con niveles que el docente adapta."],
          [
            "Materiales",
            "Preparar ejemplos, casos, rúbricas, listas de cotejo e imágenes de apoyo.",
          ],
          [
            "Retroalimentación inicial",
            "Generar preguntas o comentarios preliminares; la valoración final considera el proceso y el contexto.",
          ],
          [
            "Desarrollo profesional",
            "Resumir documentos y comparar propuestas didácticas, verificando las fuentes.",
          ],
        ],
      },
      {
        title: "Cómo formular un prompt con intención pedagógica",
        intro:
          "Incluye rol, tarea, contexto, destinatario y formato. Indica límites y pide que el sistema señale lo que no puede confirmar.",
        feature: "prompt",
        note: [
          "Revisión docente",
          "Antes de aplicar la respuesta, comprueba exactitud científica, pertinencia curricular, edad, lenguaje, accesibilidad y viabilidad. Un buen prompt no sustituye el conocimiento profesional.",
        ],
      },
      {
        title: "Tres retos: evaluación, dependencia y validación",
        points: [
          [
            "Repensar la evaluación",
            "Además del producto final, pide borradores, anotaciones, portafolios, explicaciones orales o defensa de decisiones. Define cuándo se admite la ayuda, cómo declararla y qué se evalúa.",
          ],
          [
            "Evitar el «oráculo informático»",
            "La respuesta no es una verdad automática. Abre los enlaces, revisa las citas y contrasta con fuentes independientes.",
          ],
          [
            "Validación pedagógica y edad",
            "Examina propósito, edad mínima, privacidad, accesibilidad, sesgos, costos, idioma y currículo. Protege la capacidad de decidir de las personas y las experiencias cognitivas y sociales del alumnado.",
          ],
        ],
      },
    ],
  },
  {
    label: "IA y educación",
    title: "Vinculación de la IA con la educación",
    lead: "La IA puede apoyar varias tareas educativas. Su pertinencia depende de qué se quiere enseñar, a quién y en qué contexto.",
    source:
      "Miao et al., 2021 y 2024; Miao y Holmes, 2023; Miao y Cukurova, 2024; UNESCO, 2019 y 2021.",
    topics: [
      {
        title: "Qué se entiende por IA en educación",
        intro:
          "Incluye diseño, selección y uso de sistemas de IA en enseñanza, aprendizaje, evaluación, investigación y gestión. Abarca tutores, sistemas adaptativos y herramientas generativas de uso general. Un recurso digital que solo muestra información no equivale a uno que reconoce patrones o genera recomendaciones; tampoco toda herramienta de IA fue creada para educar.",
      },
      {
        title: "Cómo puede ayudar a los estudiantes",
        points: [
          [
            "Comprender y practicar",
            "Ofrece explicaciones alternativas, ejemplos, preguntas, ejercicios y retroalimentación para decidir qué repasar.",
          ],
          [
            "Ganar autonomía",
            "El estudiante formula preguntas, evalúa respuestas y compara perspectivas al investigar o crear.",
          ],
          [
            "Acceder a los materiales",
            "Voz a texto, subtítulos, traducción o reformulación pueden ayudar si responden a las necesidades de la persona.",
          ],
        ],
      },
      {
        title: "Cómo puede ayudar a los docentes",
        points: [
          [
            "Preparar y adaptar materiales",
            "Apoya planes, actividades, preguntas, rúbricas y ajustes iniciales a distintos niveles de lectura.",
          ],
          [
            "Leer información de evaluación",
            "Ayuda a encontrar patrones que ameriten atención; datos incompletos no deben convertirse en diagnósticos.",
          ],
          [
            "Reflexionar sobre la práctica",
            "Sugiere ideas para formación profesional y estrategias didácticas.",
          ],
        ],
        note: [
          "Decisiones de alto impacto",
          "La calificación o el control de asistencia automáticos no son siempre adecuados. Revisa fiabilidad, transparencia, datos y consecuencias; ninguna decisión de alto impacto debería depender solo de una puntuación.",
        ],
      },
      {
        title: "El rol de la IA: complementar, no sustituir",
        intro:
          "El docente conserva la responsabilidad de definir objetivos, seleccionar contenidos, acompañar, interpretar necesidades y evaluar. El estudiante mantiene un papel activo al preguntar, analizar, resolver, crear y reflexionar. La relación educativa, la empatía y la experiencia no son reemplazables.",
        note: [
          "Enfoque centrado en las personas",
          "UNESCO sitúa la agencia humana, los derechos, la equidad y la inclusión en el centro de la adopción de IA.",
        ],
      },
      {
        title: "¿Utilizar IA equivale a no hacer nada?",
        points: [
          [
            "Uso pasivo",
            "Copiar y entregar una respuesta sin examinarla oculta dificultades y reduce la práctica.",
          ],
          [
            "Uso activo y crítico",
            "Preguntar, comparar, verificar, justificar cambios y explicar el uso de IA puede apoyar el aprendizaje.",
          ],
        ],
        note: [
          "Actividad: el efecto invernadero",
          "Pide una explicación a la IA, contrástala con un texto científico, marca afirmaciones correctas e incorrectas y reescribe justificando los cambios. El docente evalúa comprensión, evidencias y argumentación, no solo el texto final.",
        ],
      },
      {
        title: "Competencias que deben desarrollarse",
        points: [
          [
            "Docentes · 15 competencias en cinco dimensiones",
            "Mentalidad centrada en las personas, ética, fundamentos y aplicaciones, pedagogía con IA y desarrollo profesional.",
          ],
          [
            "Estudiantes · 12 competencias en cuatro dimensiones",
            "Mentalidad centrada en las personas, ética, técnicas y aplicaciones, y diseño de sistemas.",
          ],
          [
            "En la práctica",
            "Alfabetización digital e informacional, pensamiento crítico, creatividad, resolución de problemas, comunicación, colaboración, nociones de datos y algoritmos, reconocimiento de sesgos y criterio ético.",
          ],
        ],
      },
    ],
    check: {
      question:
        "En la actividad sobre el efecto invernadero, ¿qué evidencia muestra mejor que el estudiante comprendió?",
      options: [
        "Entregó sin cambios una respuesta bien redactada.",
        "Contrastó la explicación y justificó los cambios con evidencia.",
      ],
      correct: 1,
      explanation:
        "Contrastar y justificar hace visible el razonamiento. El texto final, por sí solo, no muestra lo que aprendió el estudiante.",
    },
  },
  {
    label: "Herramientas y plataformas",
    title: "Herramientas y plataformas para la educación",
    lead: "Son ejemplos, no recomendaciones comerciales. Verifica en los sitios oficiales la disponibilidad, las funciones, la edad mínima y los límites: un plan gratuito no incluye necesariamente todas las funciones.",
    source:
      "Sitios y páginas de ayuda oficiales citados en el documento. Consulta las referencias bibliográficas.",
    topics: [
      { title: "Asistentes conversacionales de propósito general", feature: "tools-0" },
      { title: "Investigación y trabajo con fuentes", feature: "tools-1" },
      { title: "Diseño y creación de contenidos", feature: "tools-2" },
      { title: "Educación y aprendizaje", feature: "tools-3" },
      {
        title: "Criterios para seleccionar una herramienta",
        intro: "Antes de incorporarla al aula, utiliza esta lista como guía de revisión.",
        feature: "criteria",
        note: [
          "Decidir en contexto",
          "Marcar todos los criterios no certifica una plataforma. La decisión corresponde al docente y a la institución, según el grupo, la actividad y las condiciones de uso.",
        ],
      },
    ],
  },
  {
    label: "Beneficios y desafíos",
    title: "Beneficios y desafíos de la IA en la educación",
    lead: "Los beneficios no son automáticos. Dependen de la herramienta, los materiales, la formación docente, la infraestructura, la edad y el diseño de la actividad.",
    source: "Miao y Holmes, 2023; UNESCO, 2021 y 2025.",
    topics: [
      {
        title: "Beneficios potenciales y condiciones",
        intro:
          "Selecciona un beneficio para comparar la oportunidad con la precaución que la acompaña.",
        feature: "benefits",
      },
      {
        title: "Principales desafíos",
        points: [
          [
            "Errores y respuestas inventadas",
            "Verifica afirmaciones y referencias con fuentes originales.",
          ],
          [
            "Sesgos y discriminación",
            "Los datos y el diseño pueden reproducir estereotipos y subrepresentar grupos.",
          ],
          [
            "Privacidad y protección de datos",
            "No introduzcas nombres, calificaciones, diagnósticos o expedientes de menores en herramientas no autorizadas.",
          ],
          [
            "Brecha digital",
            "Considera diferencias de conectividad, dispositivos, competencias y acceso a suscripciones.",
          ],
          [
            "Dependencia y pérdida de práctica",
            "Delegar siempre la lectura, la escritura o la resolución de problemas limita habilidades básicas.",
          ],
          [
            "Autoría, plagio y derechos de autor",
            "Aclara cómo declarar el uso, citar fuentes y respetar licencias.",
          ],
          [
            "Opacidad y responsabilidad",
            "Identifica los límites del sistema y quién responde por el resultado.",
          ],
          [
            "Impacto ambiental",
            "El entrenamiento y la operación de algunos sistemas consumen energía, materiales e infraestructura.",
          ],
        ],
      },
      {
        title: "Pautas para un uso responsable",
        points: [
          ["Verifica", "Comprueba datos, ejemplos, referencias y citas antes de usarlos."],
          ["Protege", "Utiliza solo herramientas autorizadas para datos escolares."],
          ["Declara", "Indica cuándo y para qué utilizaste IA según las normas del curso."],
          [
            "Supervisa",
            "Mantén la intervención humana en la planificación, la evaluación y las decisiones.",
          ],
          [
            "Promueve el pensamiento crítico",
            "Pide que se explique, contraste y justifique el razonamiento.",
          ],
          ["Evalúa la pertinencia", "Revisa edad, accesibilidad, sesgos y condiciones de uso."],
          [
            "Ofrece alternativas",
            "Garantiza apoyos a quienes no tienen conexión, dispositivo o acceso a planes de pago.",
          ],
        ],
      },
    ],
  },
  {
    label: "Futuro de la IA",
    title: "El futuro de la IA en la educación",
    lead: "Son escenarios posibles, no promesas. Su impacto dependerá de las decisiones pedagógicas, las políticas, la formación docente y las condiciones de cada comunidad.",
    source: "UNESCO, 2025 y 2026; Miao y Cukurova, 2024; Valentini, 2026.",
    topics: [
      {
        title: "Tendencias que pueden desarrollarse",
        points: [
          [
            "Tutores virtuales",
            "Podrían ofrecer diálogo, ejercicios y pistas, siempre que promuevan razonamiento en lugar de entregar respuestas.",
          ],
          [
            "Aprendizaje adaptativo",
            "Rutas ajustadas al progreso requieren datos pertinentes, transparencia y revisión humana.",
          ],
          [
            "Aulas con recursos inteligentes",
            "Analítica, plataformas y herramientas de accesibilidad necesitan una recopilación de datos proporcional y privada.",
          ],
          [
            "Contenido multimodal",
            "Texto, imágenes, audio, video y simulaciones ofrecen formatos para comparar y cuestionar.",
          ],
          [
            "Evaluación de procesos",
            "Mayor papel de portafolios, debates, borradores, proyectos y explicación de decisiones.",
          ],
          [
            "Apoyo a la gestión",
            "Puede ayudar a analizar información institucional, evitando decisiones automáticas opacas o de alto impacto.",
          ],
        ],
      },
      {
        title: "Nuevas competencias de los estudiantes",
        intro:
          "La alfabetización en IA implica entender capacidades, entrenamiento, límites, evaluación y riesgos. Se suma a la búsqueda de fuentes, el juicio ético, la ciudadanía digital, la protección de datos, la creatividad, la comunicación y la colaboración.",
      },
      {
        title: "Transformación del rol docente",
        intro:
          "El rol se amplía: incluye curar recursos, diseñar experiencias, mediar entre estudiantes y tecnologías, evaluar materiales y formar criterio ético. El docente decide cuándo usar IA, cuándo limitarla y cuándo conviene una actividad sin tecnología.",
      },
      {
        title: "Perspectivas para América Latina y el Caribe",
        intro:
          "Un estudio de UNESCO IESALC difundido en 2026 abarcó 200 instituciones de educación superior de 19 países. Las cifras corresponden solo a las instituciones estudiadas.",
        feature: "region",
        points: [
          [
            "Adopción no es planificación",
            "El acceso a una aplicación no garantiza mejores aprendizajes, especialmente donde hay desigualdades de conectividad, recursos y formación.",
          ],
          [
            "Prioridades regionales",
            "Formación docente, infraestructura, políticas, privacidad y materiales en español y lenguas locales, centrados en problemas educativos reales.",
          ],
          [
            "Observatorio de UNESCO",
            "Busca articular ministerios, universidades, centros de investigación y docentes para generar evidencia y fortalecer capacidades.",
          ],
        ],
      },
    ],
  },
  {
    label: "Glosario y recursos",
    title: "Recursos para seguir aprendiendo",
    lead: "Consulta las definiciones, explora materiales de acceso abierto o vuelve a las fuentes institucionales.",
    source:
      "UNESCO; Universidad de Helsinki y MinnaLearn; Microsoft Learn; OCDE; Stanford HAI; UNESCO IESALC; BID.",
    topics: [
      { title: "Glosario básico", feature: "glossary" },
      { title: "Videos y materiales audiovisuales", feature: "resources-0" },
      { title: "Cursos gratuitos o con acceso abierto", feature: "resources-1" },
      { title: "Organizaciones y centros de referencia", feature: "resources-2" },
    ],
  },
  {
    label: "Síntesis y fuentes",
    title: "Síntesis: el criterio sigue siendo humano",
    lead: "La IA puede ampliar los recursos para enseñar, aprender, investigar y crear, pero no garantiza por sí sola una educación de calidad.",
    source: "Síntesis del documento de referencia.",
    topics: [
      {
        title: "Qué hace valioso el uso educativo de la IA",
        intro:
          "Su valor depende de que responda a objetivos pedagógicos, fortalezca la participación activa, respete derechos y diversidad y se mantenga bajo orientación y responsabilidad humanas.",
        note: [
          "Pregunta para cerrar",
          "Antes de usar una herramienta, pregúntate qué aprendizaje favorece, qué debe verificar una persona y cuándo sería mejor hacer la actividad sin IA.",
        ],
        feature: "reflection",
      },
      {
        title: "Referencias bibliográficas · APA 7.ª edición",
        intro:
          "Fuentes académicas e institucionales del documento y páginas oficiales consultadas. Las fechas de consulta corresponden al documento original.",
        feature: "bibliography",
      },
    ],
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
