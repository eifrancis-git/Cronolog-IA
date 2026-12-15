import { aiDefinition, aiDefinitionSource } from "./aiDefinition";

type KeyPoint = [label: string, description: string];

export type LessonTopic = {
  title: string;
  intro?: string;
  points?: KeyPoint[];
  example?: KeyPoint;
  note?: KeyPoint;
  feature?: string;
  source?: string;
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
    label: "¿Qué es la Inteligencia Artificial?",
    title: "¿Qué es la inteligencia artificial?",
    lead: "Un filtro de correo y un recomendador de ejercicios hacen cosas distintas. ¿Qué tienen en común?",
    source: "(Russell & Norvig, 2020; OCDE, 2024)",
    topics: [
      {
        title: "Definición",
        intro: aiDefinition,
        source: aiDefinitionSource,
        points: [
          [
            "Simular una capacidad",
            "Un sistema puede reproducir parte de lo que hacemos al razonar: clasificar información o evaluar opciones. Lo hace mediante operaciones computacionales, no pensando como una persona.",
          ],
          [
            "Aprender de datos o seguir reglas",
            "Algunos sistemas ajustan sus modelos al encontrar relaciones entre ejemplos. Otros aplican reglas definidas por especialistas y pueden funcionar sin aprender de los datos.",
          ],
          [
            "Inferir un resultado",
            "Según la OCDE, a partir de entradas y objetivos explícitos o implícitos, el sistema infiere cómo producir predicciones, recomendaciones, contenido o decisiones que pueden influir en entornos físicos o virtuales.",
          ],
          [
            "Una tarea, unas condiciones",
            "Lo que puede hacer cada sistema depende de su diseño, sus datos, el contexto en que se usa y la supervisión que recibe.",
          ],
        ],
        example: [
          "El filtro de correo",
          "Si un filtro se entrenó para reconocer mensajes no deseados, puede clasificar un correo nuevo a partir de patrones. No necesita comprender el mensaje como lo haría quien lo recibe.",
        ],
        note: [
          "Simular no es pensar",
          "Una respuesta convincente no demuestra conciencia, experiencia humana, comprensión del contexto social ni criterio moral.",
        ],
      },
      {
        title: "Características y capacidades frecuentes",
        source: aiDefinitionSource,
        intro:
          "Para entender una herramienta, fíjate en lo que recibe y en el resultado que entrega.",
        points: [
          [
            "Analizar datos",
            "Puede procesar textos, números, imágenes o sonidos, según cómo esté diseñada.",
          ],
          [
            "Reconocer patrones",
            "Busca rasgos que se repiten, semejanzas o casos fuera de lo habitual.",
          ],
          [
            "Predecir y clasificar",
            "Estima qué podría pasar o coloca un elemento en una categoría, como «correo no deseado».",
          ],
          [
            "Procesar lenguaje",
            "Analiza o produce texto y voz; eso no equivale a comprenderlos como una persona.",
          ],
          ["Recomendar", "Sugiere un recurso o una actividad según ciertos datos y criterios."],
          ["Generar", "Algunos modelos crean textos, imágenes, audio, video o código."],
          [
            "Adaptarse",
            "Algunos modelos se ajustan durante el entrenamiento o responden de otra forma según el contexto; otros siguen reglas fijas.",
          ],
        ],
        note: [
          "No toda IA hace lo mismo",
          "Que un sistema clasifique bien no significa que pueda generar contenido, aprender con cada uso o tomar decisiones por sí solo.",
        ],
      },
      {
        title: "¿Cómo funciona un sistema de IA?",
        source: aiDefinitionSource,
        intro:
          "Recorre las etapas con el caso de un sistema que recomienda ejercicios de fracciones.",
        points: [
          [
            "Entrenamiento: ajustar el modelo",
            "El sistema busca relaciones en los ejemplos disponibles para mejorar en la tarea prevista.",
          ],
          [
            "Inferencia: aplicar lo aprendido",
            "Ante una entrada nueva, el modelo ya ajustado produce un resultado. No tiene que volver a entrenarse para responder.",
          ],
        ],
        feature: "steps",
        note: [
          "Una sugerencia no es un diagnóstico",
          "Si se repiten ciertos errores, el sistema puede recomendar actividades. El docente revisa el trabajo, conversa con el estudiante y decide qué apoyo conviene.",
        ],
      },
      {
        title: "IA basada en reglas, predictiva y generativa",
        intro: "Una forma sencilla de distinguirlas es preguntar qué tarea cumple cada una.",
        source: "Goodfellow et al. (2016); Miao & Holmes (2023)",
        points: [
          [
            "Reglas: aplicar instrucciones",
            "Sigue relaciones fijadas por especialistas. Puede resolver tareas bien delimitadas sin entrenarse con grandes colecciones de datos.",
          ],
          [
            "Predictiva: estimar",
            "Calcula una categoría, un valor o una probabilidad. Filtrar correo no deseado es un ejemplo de clasificación.",
          ],
          [
            "Generativa: producir contenido",
            "Crea texto, imágenes u otros materiales a partir de patrones aprendidos e instrucciones.",
          ],
        ],
        note: [
          "Las categorías pueden combinarse",
          "Un mismo sistema puede buscar información, clasificarla y generar una respuesta.",
        ],
      },
    ],
  },
  {
    label: "Línea de tiempo",
    title: "Línea de tiempo y evolución de la IA",
    lead: "La IA no empezó con ChatGPT. Recorre su historia preguntándote qué se logró en cada etapa.",
    source:
      "Russell y Norvig, 2020; McCarthy et al., 1955; IBM, s. f.; Krizhevsky et al., 2012; OpenAI, 2022; Anthropic, 2023.",
    topics: [
      {
        title: "Explora los hitos",
        intro:
          "Elige dos hitos en la línea de tiempo. Identifica qué problema abordó cada sistema, qué mostró su resultado y qué no permite concluir.",
        feature: "timeline",
        example: [
          "Del tablero a la conversación",
          "Compara a Deep Blue con un asistente conversacional. Ganar un encuentro de ajedrez demuestra un avance en una tarea concreta; responder preguntas por escrito muestra una capacidad diferente.",
        ],
        note: [
          "No fue un avance continuo",
          "Hubo períodos de expectativas altas y otros de menor interés e inversión. A esos retrocesos se les conoce como «inviernos de la IA».",
        ],
      },
      {
        title: "¿Cómo interpretar la cronología?",
        intro:
          "Para leer una fecha, distingue entre proponer una idea, impulsar una técnica y hacer accesible una herramienta.",
        points: [
          [
            "Dartmouth: propuesta y encuentro",
            "La propuesta se escribió en 1955; el encuentro ocurrió en 1956. Las dos fechas se refieren a hechos distintos.",
          ],
          [
            "AlexNet: un avance, no un origen",
            "Su resultado en reconocimiento de imágenes impulsó el aprendizaje profundo en 2012. La técnica ya existía.",
          ],
          [
            "ChatGPT y Claude: acceso conversacional",
            "ChatGPT amplió ese acceso en 2022 y Anthropic presentó Claude en 2023. No fueron el punto de partida de la IA generativa.",
          ],
        ],
      },
    ],
  },
  {
    label: "Conceptos fundamentales",
    title: "Conceptos fundamentales de la IA",
    lead: "Distingue los ejemplos que recibe un sistema, los pasos que aplica y lo que obtiene al entrenarse.",
    source:
      "Mitchell, 1997; Goodfellow et al., 2014 y 2016; LeCun et al., 2015; Vaswani et al., 2017; Jurafsky y Martin, 2024; Miao y Holmes, 2023.",
    topics: [
      {
        title: "Algoritmos, datos y modelos",
        intro:
          "No son nombres distintos para lo mismo. Piensa en una herramienta que clasifica respuestas escritas.",
        points: [
          [
            "Algoritmo: los pasos",
            "Es una secuencia ordenada y finita de instrucciones. Puede indicar, por ejemplo, cómo ajustar un modelo.",
          ],
          [
            "Datos: los ejemplos",
            "Son registros que usa o recibe el sistema. En este caso, pueden ser respuestas escritas de distintas maneras.",
          ],
          [
            "Modelo: la estructura que responde",
            "Es el resultado de un diseño, una configuración o un entrenamiento. Una vez disponible, puede clasificar una respuesta nueva.",
          ],
          [
            "Parámetros: los ajustes internos",
            "Son valores del modelo que cambian durante el entrenamiento para mejorar en la tarea.",
          ],
        ],
        example: [
          "Distintas maneras de responder",
          "Si la herramienta solo vio una forma de escribir la respuesta correcta, podría interpretar peor otra variante válida. Al probarla, incluye distintas formas de expresión.",
        ],
        note: [
          "Importa qué representan los datos",
          "Tener muchos ejemplos no basta si dejan por fuera formas de expresión o contextos que el sistema encontrará al usarse.",
        ],
      },
      {
        title: "Machine Learning: aprendizaje automático",
        intro:
          "En vez de escribir a mano una regla para cada caso, se usan métodos que permiten identificar patrones y mejorar en una tarea definida.",
        points: [
          [
            "Supervisado: ejemplos con respuesta",
            "Aprende con ejercicios que ya están marcados como correctos o incorrectos.",
          ],
          [
            "No supervisado: buscar grupos",
            "Agrupa patrones de uso en una plataforma sin etiquetas previas. Los grupos necesitan interpretación.",
          ],
          [
            "Autosupervisado: pistas del propio material",
            "El entrenamiento puede usar el texto disponible para aprender a predecir partes de una secuencia.",
          ],
          [
            "Por refuerzo: aprender de resultados",
            "En un juego, el sistema ajusta sus acciones según las recompensas o penalizaciones que recibe.",
          ],
        ],
        note: [
          "Un patrón no define a una persona",
          "Si una plataforma sugiere una ruta de práctica, el docente la revisa. La recomendación no debe convertirse en una etiqueta para el estudiante.",
        ],
      },
      {
        title: "Deep Learning: aprendizaje profundo",
        intro:
          "Es una rama del aprendizaje automático que usa redes neuronales con varias capas. Cada capa transforma la información antes de pasarla a la siguiente.",
        points: [
          ["Para qué sirve", "Puede ayudar a reconocer rasgos en imágenes, sonidos o textos."],
          [
            "Qué necesita",
            "Su rendimiento depende de los datos, la capacidad de cómputo y cómo se realiza el entrenamiento.",
          ],
        ],
        example: [
          "Subtítulos de una clase",
          "Una transcripción puede ayudar a seguir el audio. Revísala: la calidad de la grabación, el acento o el idioma pueden afectar el resultado.",
        ],
      },
      {
        title: "Redes neuronales artificiales",
        points: [
          [
            "Unidades conectadas",
            "Cada unidad recibe valores, hace cálculos y envía el resultado a otras unidades de la red.",
          ],
          [
            "Pesos de las conexiones",
            "Son valores que influyen en cuánto aporta una señal. Al entrenar la red, se ajustan para mejorar su desempeño.",
          ],
        ],
        note: [
          "La analogía tiene un límite",
          "Una red neuronal artificial es un modelo matemático, no un cerebro humano.",
        ],
      },
      {
        title: "Modelos de lenguaje: modelos estadísticos, NLM y LLM",
        intro:
          "Estos modelos estiman qué elementos del lenguaje suelen aparecer juntos o en qué orden. No todos lo hacen del mismo modo.",
        points: [
          [
            "Estadísticos",
            "Usan frecuencias observadas en colecciones de textos. Los n-gramas, por ejemplo, permiten observar secuencias cortas de palabras o fragmentos.",
          ],
          [
            "NLM: modelos neuronales",
            "Representan palabras o fragmentos con números y usan redes para captar relaciones entre ellos en su contexto.",
          ],
          [
            "LLM: grandes modelos de lenguaje",
            "Se entrenan con grandes colecciones de textos y muchos parámetros. Pueden resumir o traducir, pero también dar datos desactualizados o inventar referencias.",
          ],
        ],
        note: [
          "Cuidado con la sigla SLM",
          "También se usa para «modelos pequeños de lenguaje». Aquí llamamos «modelos estadísticos» a la familia clásica.",
        ],
      },
      {
        title: "Inteligencia artificial generativa",
        points: [
          [
            "Qué produce",
            "Crea texto, imágenes, audio, video o código a partir de patrones aprendidos y de las entradas que recibe.",
          ],
          [
            "Qué técnicas usa",
            "Puede usar modelos Transformer, de difusión o redes generativas adversarias. Un generador de imágenes no tiene por qué ser un modelo de lenguaje.",
          ],
        ],
        example: [
          "De la instrucción al borrador",
          "Puedes pedir un resumen de una lectura. El resumen es un punto de partida: comprueba si conserva las ideas del texto y si incluye afirmaciones que no aparecen allí.",
        ],
        note: [
          "El prompt orienta, no garantiza",
          "Una instrucción más clara ayuda a pedir el resultado deseado, pero no garantiza su exactitud.",
        ],
      },
    ],
  },
  {
    label: "IA generativa en el aula",
    title: "IA generativa y modelos de lenguaje en el aula",
    lead: "Una respuesta rápida solo es útil para aprender si puedes entenderla, comprobarla y usarla con un propósito.",
    source: "Miao y Holmes, 2023.",
    topics: [
      {
        title: "Usos posibles con estudiantes",
        intro:
          "Elige una tarea que conserve tu participación: preguntar, comparar, revisar o practicar.",
        points: [
          [
            "Explorar un concepto",
            "Pide una analogía y comprueba en qué se parece al concepto y en qué deja de servir.",
          ],
          [
            "Practicar un idioma",
            "Simula una conversación y compara el vocabulario sugerido con lo visto en clase.",
          ],
          [
            "Mejorar un borrador",
            "Pide observaciones sobre la claridad. Decide tú qué cambios hacer y conserva la autoría.",
          ],
          [
            "Preparar un repaso",
            "Convierte una lectura en preguntas y contéstalas antes de revisar las respuestas sugeridas.",
          ],
          [
            "Acceder al material",
            "Prueba subtítulos, lectura en voz alta o una reformulación y verifica que respondan a la necesidad.",
          ],
        ],
        example: [
          "Repasar con preguntas",
          "Pide preguntas sobre un texto de clase. Responde sin mirar y luego comprueba tanto tus respuestas como las de la herramienta con el texto original.",
        ],
        note: [
          "La herramienta es un apoyo",
          "Una respuesta generada no demuestra lo que aprendiste. Explica con tus palabras y justifica lo que conservas o corriges.",
        ],
      },
      {
        title: "Usos posibles para docentes",
        points: [
          [
            "Planificar",
            "Pide un borrador de secuencia y comprueba si sus actividades conducen al objetivo de la clase.",
          ],
          [
            "Adaptar",
            "Compara versiones de una lectura con distinta dificultad y revisa que conserven las ideas importantes.",
          ],
          [
            "Preparar materiales",
            "Usa ejemplos, casos y rúbricas generadas como borradores para revisar.",
          ],
          [
            "Retroalimentar",
            "Pide preguntas orientadoras sin delegar la valoración del trabajo ni perder de vista el contexto del estudiante.",
          ],
          [
            "Formarse",
            "Compara estrategias didácticas y verifica las fuentes antes de aplicarlas.",
          ],
        ],
      },
      {
        title: "¿Cómo formular un prompt con intención pedagógica?",
        intro:
          "Un prompt es la instrucción que das a la herramienta. En el ejemplo del ciclo del agua, selecciona cada parte para ver qué aporta al pedido.",
        feature: "prompt",
        note: [
          "La revisión ocurre después",
          "Antes de usar la actividad, verifica la exactitud científica, la edad del grupo, el currículo y si los materiales son accesibles y viables.",
        ],
      },
      {
        title: "Tres retos: evaluación, dependencia y validación",
        points: [
          [
            "Evaluar el proceso",
            "Pide borradores, anotaciones o una defensa oral. Aclara cuándo se permite usar IA y cómo declarar ese uso.",
          ],
          [
            "Evitar la dependencia",
            "No aceptes una respuesta por su tono seguro. Abre las citas y contrasta las afirmaciones con fuentes independientes.",
          ],
          [
            "Validar antes de usar",
            "Comprueba edad recomendada, privacidad, accesibilidad, sesgos, costos y relación con el currículo.",
          ],
        ],
      },
    ],
  },
  {
    label: "IA y educación",
    title: "Vinculación de la IA con la educación",
    lead: "Antes de abrir una herramienta, define qué necesita aprender el grupo y cómo sabrás si lo consiguió.",
    source:
      "Miao et al., 2021 y 2024; Miao y Holmes, 2023; Miao y Cukurova, 2024; UNESCO, 2019 y 2021.",
    topics: [
      {
        title: "¿Qué se entiende por IA en educación?",
        intro:
          "Abarca el diseño, la selección y el uso de sistemas de IA para enseñar, aprender, evaluar, investigar o gestionar actividades educativas.",
        points: [
          [
            "Herramientas diseñadas para aprender",
            "Un tutor o un sistema de práctica adaptativa puede haberse creado para una tarea educativa concreta.",
          ],
          [
            "Herramientas de uso general",
            "Un asistente generativo puede usarse en clase aunque no se haya creado para enseñar. Su utilidad depende de la actividad y de la orientación docente.",
          ],
        ],
        example: [
          "Mostrar no es recomendar",
          "Una página que presenta los mismos ejercicios de fracciones a todo el grupo es un recurso digital. Un sistema que analiza respuestas y sugiere otros ejercicios puede usar IA para recomendar.",
        ],
        note: [
          "El objetivo va primero",
          "No elijas una herramienta solo porque incorpora IA. Decide si ayuda a una tarea de aprendizaje concreta.",
        ],
      },
      {
        title: "¿Cómo puede ayudar a los estudiantes?",
        points: [
          [
            "Comprender y practicar",
            "Pide otra explicación de un tema y úsala para identificar qué parte aún necesitas repasar.",
          ],
          [
            "Ganar autonomía",
            "Compara opciones y explica por qué eliges una; no dejes que el sistema decida por ti.",
          ],
          [
            "Acceder a materiales",
            "Prueba voz a texto, subtítulos o traducción y revisa si la ayuda funciona para la persona y el contexto.",
          ],
        ],
      },
      {
        title: "¿Cómo puede ayudar a los docentes?",
        points: [
          [
            "Preparar recursos",
            "Adapta un borrador de actividad al nivel, los objetivos y los recursos del grupo.",
          ],
          [
            "Revisar el progreso",
            "Usa patrones de errores para decidir qué revisar con los estudiantes, no para asignarles un diagnóstico automático.",
          ],
          [
            "Reflexionar sobre la práctica",
            "Compara propuestas didácticas y evalúa qué estrategia conviene a tu grupo.",
          ],
        ],
        note: [
          "La calificación exige juicio profesional",
          "Las decisiones importantes no deben depender solo de una puntuación automática.",
        ],
      },
      {
        title: "El rol de la IA: complementar, no sustituir",
        points: [
          [
            "El docente orienta",
            "Define los objetivos, acompaña al grupo y evalúa con criterios pedagógicos.",
          ],
          [
            "El estudiante participa",
            "Formula preguntas, verifica, crea y explica su razonamiento.",
          ],
          [
            "Las personas deciden",
            "La adopción debe respetar la equidad, la inclusión y los derechos de quienes aprenden.",
          ],
        ],
      },
      {
        title: "¿Utilizar IA equivale a no hacer nada?",
        points: [
          [
            "Uso pasivo",
            "Copiar una respuesta sin examinarla quita práctica y puede ocultar qué parte no entendiste.",
          ],
          ["Uso activo", "Contrastar, corregir y justificar cambios hace visible tu razonamiento."],
        ],
        example: [
          "El efecto invernadero",
          "Compara una explicación generada con un texto científico. Marca lo correcto, corrige los errores y explica qué evidencia respalda cada cambio.",
        ],
      },
      {
        title: "Competencias que deben desarrollarse",
        points: [
          [
            "Docentes",
            "UNESCO reúne 15 competencias en cinco dimensiones: enfoque humano, ética, fundamentos y aplicaciones, pedagogía con IA y desarrollo profesional.",
          ],
          [
            "Estudiantes",
            "UNESCO reúne 12 competencias en cuatro dimensiones: enfoque humano, ética, técnicas y aplicaciones, y diseño de sistemas de IA.",
          ],
          [
            "En la práctica",
            "Verificar fuentes, reconocer sesgos, colaborar y justificar cuándo conviene usar IA son maneras de aplicar esas competencias.",
          ],
        ],
      },
    ],
  },
  {
    label: "Herramientas y plataformas",
    title: "Herramientas y plataformas para la educación",
    lead: "Empieza por la tarea: ¿quieres practicar, consultar fuentes, preparar una actividad o crear un recurso?",
    source: "Sitios y páginas de ayuda oficiales citados en el documento.",
    topics: [
      {
        title: "Asistentes conversacionales de propósito general",
        intro:
          "Responden en forma de diálogo. Pueden ayudar a explorar un tema o a preparar un borrador, pero no sustituyen las fuentes de clase.",
        feature: "tools-0",
        example: [
          "Comparar explicaciones",
          "Pide dos versiones de una explicación y decide, con el material de clase, cuál es más clara y cuál está mejor respaldada.",
        ],
        note: [
          "Los nombres son ejemplos, no recomendaciones",
          "Consulta los sitios oficiales para confirmar funciones, edad mínima, privacidad y condiciones de acceso antes de elegir.",
        ],
      },
      {
        title: "Investigación y trabajo con fuentes",
        intro:
          "Algunas herramientas buscan en la web o en literatura científica; otras trabajan con los documentos que seleccionas. Identifica de dónde sale cada respuesta.",
        feature: "tools-1",
        example: [
          "Volver al documento original",
          "Después de recibir un resumen, abre la fuente citada y localiza el pasaje que respalda la afirmación.",
        ],
      },
      {
        title: "Diseño y creación de contenidos",
        intro:
          "Sirven para preparar borradores visuales. Revisa qué comunican y qué puedes publicar según las licencias.",
        feature: "tools-2",
        example: [
          "Preparar una infografía",
          "Usa un borrador para organizar las ideas. Antes de compartirlo, comprueba el contenido, la legibilidad y las condiciones de uso de las imágenes.",
        ],
      },
      {
        title: "Educación y aprendizaje",
        intro:
          "Un tutor, unas tarjetas de estudio y una práctica de idiomas apoyan tareas diferentes. Elige según lo que necesitas practicar.",
        feature: "tools-3",
      },
      {
        title: "Criterios para seleccionar una herramienta",
        intro:
          "Usa la lista para revisar una herramienta antes de llevarla al aula o recomendarla al grupo.",
        feature: "criteria",
        note: [
          "La lista orienta; no certifica",
          "Si una herramienta no es adecuada para la edad o no está autorizada para los datos que requiere, busca otra opción para cumplir el mismo objetivo.",
        ],
      },
    ],
  },
  {
    label: "Beneficios y desafíos",
    title: "Beneficios y desafíos de la IA en la educación",
    lead: "Por cada ayuda que ofrece la IA, pregúntate qué hay que revisar para que de verdad sirva al aprendizaje.",
    source: "Miao y Holmes, 2023; UNESCO, 2021 y 2025.",
    topics: [
      {
        title: "Beneficios potenciales y condiciones",
        intro: "Selecciona un beneficio y compara la oportunidad con su precaución.",
        feature: "benefits",
        example: [
          "Practicar con pistas",
          "Si un sistema propone un ejercicio más sencillo, revisa si esa práctica ayuda a superar el error o si hace falta otro tipo de apoyo.",
        ],
        note: [
          "El beneficio no es automático",
          "Importan la calidad del recurso, la preparación docente, las condiciones de acceso y cómo se usa la herramienta en la actividad.",
        ],
      },
      {
        title: "Principales desafíos",
        points: [
          [
            "Errores",
            "Una cita puede sonar convincente y no existir. Búscala en la fuente original.",
          ],
          [
            "Sesgos",
            "Revisa si algunos grupos, contextos o modos de expresión están poco representados o reciben un trato desigual.",
          ],
          [
            "Privacidad",
            "No escribas nombres, calificaciones ni otros datos identificables en servicios no autorizados.",
          ],
          [
            "Brecha digital",
            "Si no todo el grupo tiene conexión, dispositivo o acceso de pago, ofrece otra forma de participar.",
          ],
          ["Dependencia", "Reserva momentos para leer, escribir y resolver sin asistencia."],
          [
            "Autoría",
            "Declara cómo usaste IA, cita las fuentes consultadas y respeta las licencias.",
          ],
          [
            "Responsabilidad",
            "Averigua qué puede hacer el sistema, qué límites tiene y quién responde por el resultado.",
          ],
          [
            "Impacto ambiental",
            "El entrenamiento y el uso de algunos sistemas requieren energía, infraestructura y materiales.",
          ],
        ],
      },
      {
        title: "Pautas para un uso responsable",
        points: [
          ["Verifica", "Contrasta los datos y ejemplos con fuentes rastreables."],
          ["Protege", "Utiliza solo herramientas autorizadas para los datos escolares."],
          ["Declara", "Explica cuándo usaste IA y para qué, según las reglas de la actividad."],
          [
            "Supervisa",
            "Conserva la intervención humana en la planificación, la evaluación y las decisiones.",
          ],
          [
            "Pide evidencias",
            "Valora cómo el estudiante explica, contrasta y justifica su respuesta.",
          ],
          [
            "Evalúa",
            "Comprueba que la herramienta se ajusta a la edad y al contexto y que no excluye ni discrimina.",
          ],
          [
            "Ofrece alternativas",
            "Garantiza que la tarea pueda hacerse aunque no se disponga de conexión, dispositivo o suscripción.",
          ],
        ],
      },
    ],
  },
  {
    label: "Futuro de la IA",
    title: "El futuro de la IA en la educación",
    lead: "Imagina cómo podría cambiar una clase y qué condiciones harían deseable ese cambio.",
    source: "UNESCO, 2025 y 2026; Miao y Cukurova, 2024; Valentini, 2026.",
    topics: [
      {
        title: "Tendencias que pueden desarrollarse",
        points: [
          [
            "Tutores virtuales",
            "Podrían ofrecer pistas y nuevos ejercicios en vez de entregar directamente la respuesta.",
          ],
          [
            "Práctica adaptativa",
            "Podría ajustar la dificultad al progreso con datos pertinentes, criterios claros y revisión humana.",
          ],
          [
            "Aulas con recursos inteligentes",
            "Podrían integrar analítica del aprendizaje, traducción y apoyos de accesibilidad sin recoger datos innecesarios.",
          ],
          [
            "Contenido multimodal",
            "Combinar texto, imagen, audio o simulación permitiría comparar cómo explica cada formato el mismo tema.",
          ],
          [
            "Evaluación del proceso",
            "Los portafolios, debates y borradores pueden mostrar cómo se llegó al resultado.",
          ],
          [
            "Apoyo a la gestión",
            "La IA puede ayudar a analizar información institucional sin dejarle decisiones importantes que no se puedan explicar o revisar.",
          ],
        ],
        example: [
          "Una pista en lugar de la solución",
          "Imagina un tutor que, ante un error de fracciones, pregunta si los denominadores son iguales. La pista sirve si el estudiante puede explicar qué hará después.",
        ],
        note: [
          "Una posibilidad no es una promesa",
          "Los resultados dependen de decisiones pedagógicas, políticas, formación docente y condiciones de cada comunidad.",
        ],
      },
      {
        title: "Nuevas competencias de los estudiantes",
        points: [
          [
            "Alfabetización en IA",
            "Aprende a explicar para qué sirve un sistema, cómo se ajusta y por qué puede equivocarse.",
          ],
          [
            "Ciudadanía digital",
            "Comprueba fuentes, protege datos y colabora con otras personas sin dejar de aplicar criterio propio.",
          ],
        ],
      },
      {
        title: "Transformación del rol docente",
        points: [
          [
            "Seleccionar y diseñar",
            "Evalúa la calidad de los materiales y prepara experiencias con un objetivo claro.",
          ],
          [
            "Mediar y decidir",
            "Acompaña al grupo y decide cuándo da mejores resultados una actividad con IA y cuándo conviene hacerla sin ella.",
          ],
        ],
      },
      {
        title: "Perspectivas para América Latina y el Caribe",
        intro:
          "UNESCO IESALC estudió 200 instituciones de educación superior de 19 países. Lee las cifras como resultados de esa muestra, no de todas las universidades de la región.",
        feature: "region",
        points: [
          [
            "Usar no equivale a planificar",
            "Probar IA en alguna tarea no es lo mismo que tener una estrategia institucional.",
          ],
          [
            "Prioridades regionales",
            "Fortalecer la infraestructura y la formación docente, proteger la privacidad y contar con materiales en español y otras lenguas locales.",
          ],
          [
            "Observatorio de UNESCO",
            "Vincula instituciones para reunir evidencia y fortalecer sus capacidades.",
          ],
        ],
      },
    ],
  },
  {
    label: "Glosario y recursos",
    title: "Recursos para seguir aprendiendo",
    lead: "Usa el glosario para aclarar palabras nuevas y elige un material según lo que quieras profundizar.",
    source:
      "UNESCO; Universidad de Helsinki y MinnaLearn; Microsoft Learn; OCDE; Stanford HAI; UNESCO IESALC; BID.",
    topics: [
      {
        title: "Glosario básico",
        intro:
          "Escribe un término para encontrar su definición. Luego intenta explicarlo con tus palabras.",
        feature: "glossary",
        example: [
          "Una palabra en contexto",
          "Busca «alucinación». Piensa en una respuesta que cita un artículo inexistente y explica por qué abrir la fuente es parte de la comprobación.",
        ],
        note: [
          "Comprender es poder aplicar",
          "Además de recordar una definición, reconoce un ejemplo, explica por qué encaja y señala qué habría que verificar.",
        ],
      },
      {
        title: "Videos y materiales audiovisuales",
        intro:
          "Si estás empezando, elige un video introductorio. Anota una idea que puedas explicar y una pregunta para discutir en clase.",
        feature: "resources-0",
      },
      {
        title: "Cursos gratuitos o con acceso abierto",
        intro:
          "Escoge según tu meta: comprender conceptos, aplicar IA a la enseñanza o profundizar en ética. Comprueba las condiciones de acceso y certificación.",
        feature: "resources-1",
      },
      {
        title: "Organizaciones y centros de referencia",
        intro:
          "Si necesitas comprobar una definición o investigar un problema educativo, consulta las publicaciones de la institución correspondiente y revisa su fecha y alcance.",
        feature: "resources-2",
      },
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
    "La tarea es recomendar ejercicios de fracciones a partir de errores frecuentes, no determinar por qué un estudiante tiene dificultades.",
  ],
  [
    "Preparar los datos",
    "Reúne ejemplos de respuestas que representen distintas formas de resolver los ejercicios. Comprueba la calidad de los registros y que esté permitido usarlos.",
  ],
  [
    "Entrenar o configurar",
    "Según el método, ajusta el modelo con ejemplos o establece reglas que relacionen ciertos errores con ejercicios de práctica.",
  ],
  [
    "Probar y evaluar",
    "Prueba el sistema con respuestas que no se usaron para ajustarlo. Revisa si las recomendaciones son pertinentes y si hay errores, sesgos o riesgos.",
  ],
  [
    "Inferir y obtener un resultado",
    "El sistema recibe un ejercicio nuevo, reconoce un patrón en la respuesta y propone una actividad de práctica.",
  ],
  [
    "Supervisar y mejorar",
    "El docente revisa el trabajo y decide si la actividad sugerida ayuda. Usar el sistema no significa que el modelo se vuelva a entrenar después de cada respuesta.",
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
    "Ofrecer otra explicación o variar la dificultad de los ejercicios de práctica.",
    "Comprueba si el cambio responde a la dificultad real. Una recomendación basada en pocos datos no define al estudiante.",
  ],
  [
    "Retroalimentación",
    "Sugerir una pista o una pregunta para que el estudiante revise cómo resolvió un ejercicio.",
    "Pide que el estudiante explique su razonamiento. La herramienta puede pasar por alto errores y no debe ser la única base para evaluar.",
  ],
  [
    "Accesibilidad",
    "Ofrecer subtítulos, transcripciones o una lectura en voz alta para consultar un material de distintas maneras.",
    "Prueba el recurso con quienes lo usarán. Puede cometer errores con ciertos acentos, lenguas indígenas o variedades del español.",
  ],
  [
    "Apoyo docente",
    "Preparar un borrador de rúbrica o de plan de clase para revisarlo.",
    "Ajusta el borrador a los objetivos, recursos y contexto del grupo. Reserva tiempo para comprobarlo antes de usarlo.",
  ],
  [
    "Investigación",
    "Proponer fuentes para empezar a investigar un tema o resumir un texto largo.",
    "Abre los documentos originales: una cita puede no existir o no respaldar la afirmación. El resumen también puede dejar fuera otras perspectivas.",
  ],
  [
    "Creatividad",
    "Explorar dos o más formas de resolver un problema o presentar un proyecto.",
    "Compara las opciones y desarrolla tu propia propuesta. Aceptar sin revisar la primera respuesta puede reducir la práctica de resolver por cuenta propia.",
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
  [
    "LLM",
    "Modelo grande de lenguaje entrenado con grandes colecciones de textos para procesar y generar lenguaje.",
  ],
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
