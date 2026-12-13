import type { PlatformIconName } from "./PlatformIcon";

type Platform = {
  name: string;
  icon: PlatformIconName;
  url: string;
  function: string;
  use: string;
  caution: string;
};

export const platforms: Platform[][] = [
  [
    {
      name: "ChatGPT · OpenAI",
      icon: "conversation",
      url: "https://chatgpt.com/",
      function:
        "Asistente conversacional para explicar, proponer actividades, redactar borradores y, según las funciones habilitadas, analizar archivos o generar imágenes.",
      use: "Preparar preguntas, comparar explicaciones, revisar borradores y diseñar secuencias.",
      caution:
        "Tiene un nivel gratuito y planes de pago con distintos límites. Revisa edad, privacidad y disponibilidad.",
    },
    {
      name: "Gemini · Google",
      icon: "sparkles",
      url: "https://gemini.google.com/",
      function:
        "Asistente multimodal que trabaja con texto y, según la función, imágenes, audio, archivos y servicios de Google.",
      use: "Explicar contenidos, generar ideas, analizar documentos y apoyar la investigación.",
      caution:
        "Hay acceso sin costo y planes Google AI. Los límites y la disponibilidad dependen del país, la cuenta y la edad.",
    },
    {
      name: "Claude · Anthropic",
      icon: "writing",
      url: "https://claude.ai/",
      function:
        "Asistente orientado a redactar, explicar, analizar y trabajar con documentos. Anthropic ofrece iniciativas como Claude for Education y Claude for Teachers.",
      use: "Orientar la escritura, plantear preguntas socráticas y analizar borradores y textos.",
      caution:
        "Hay modalidad gratuita y planes de pago. Los programas educativos pueden tener requisitos institucionales o geográficos.",
    },
  ],
  [
    {
      name: "NotebookLM · Google",
      icon: "notebook",
      url: "https://notebooklm.google.com/",
      function:
        "Permite reunir fuentes compatibles y hacer preguntas sobre ellas. Puede crear resúmenes, guías y panoramas de audio o video con referencias a las fuentes incorporadas.",
      use: "Estudiar lecturas seleccionadas, preparar guías o comparar documentos.",
      caution:
        "Ofrece acceso básico y funciones ampliadas según el plan. Contrasta sus resultados con los documentos originales.",
    },
    {
      name: "Perplexity",
      icon: "compass",
      url: "https://www.perplexity.ai/",
      function:
        "Motor de búsqueda asistido por IA que sintetiza páginas web y enlaza las fuentes utilizadas.",
      use: "Explorar un tema, localizar fuentes y formular preguntas de investigación.",
      caution:
        "Tiene versión gratuita y planes de pago. Ver una cita no demuestra que la fuente sea académica, actual o respalde la afirmación.",
    },
    {
      name: "Elicit",
      icon: "research",
      url: "https://elicit.com/",
      function:
        "Busca y organiza literatura científica, resume artículos y permite extraer información de estudios.",
      use: "Localizar investigaciones, comparar métodos y organizar revisiones de literatura.",
      caution:
        "Tiene plan básico con límites y planes de pago. Lee los artículos originales y evalúa la calidad metodológica.",
    },
  ],
  [
    {
      name: "Canva",
      icon: "canvas",
      url: "https://www.canva.com/",
      function: "Plataforma de diseño con funciones de IA que dependen del plan.",
      use: "Elaborar presentaciones, infografías, fichas, carteleras y recursos visuales o interactivos.",
      caution:
        "Hay planes gratuitos y de pago. Canva Education gratuito se dirige a instituciones escolares elegibles (K–12); no se extiende a todo el alumnado universitario.",
    },
    {
      name: "Adobe Firefly",
      icon: "wand",
      url: "https://firefly.adobe.com/",
      function:
        "Herramientas generativas de Adobe para crear o editar imágenes y otros recursos visuales y audiovisuales.",
      use: "Crear bocetos, ilustraciones y gráficos para materiales educativos.",
      caution:
        "Cuenta con opciones gratuitas limitadas y planes con créditos. Revisa términos, derechos, licencias y procedencia antes de publicar.",
    },
  ],
  [
    {
      name: "Khan Academy / Khanmigo",
      icon: "graduation",
      url: "https://www.khanacademy.org/khanmigo",
      function:
        "Khan Academy ofrece recursos de aprendizaje; Khanmigo es su asistente de IA para tutoría y planificación.",
      use: "Guiar la práctica paso a paso, plantear preguntas y preparar clases según la modalidad.",
      caution:
        "Los recursos tradicionales son gratuitos. Khanmigo tiene requisitos de edad, país y modalidad; para estudiantes puede depender de familias elegibles o acuerdos institucionales.",
    },
    {
      name: "Quizlet",
      icon: "flashcards",
      url: "https://quizlet.com/",
      function:
        "Plataforma de estudio con tarjetas, pruebas y herramientas de IA para generar guías, resúmenes y ejercicios.",
      use: "Practicar la recuperación activa, repasar y autoevaluarse.",
      caution:
        "Parte del servicio es gratuito y las funciones avanzadas pueden requerir otro plan. Revisa los materiales generados.",
    },
    {
      name: "Duolingo",
      icon: "globe",
      url: "https://www.duolingo.com/",
      function:
        "Plataforma de idiomas con práctica, retroalimentación y funciones conversacionales basadas en IA.",
      use: "Practicar vocabulario, gramática y conversaciones simuladas sin reemplazar la interacción real.",
      caution:
        "Tiene modalidad gratuita y suscripciones. Algunas funciones están en Duolingo Max; el acceso a Explain My Answer se ha ampliado en cursos seleccionados.",
    },
  ],
];
