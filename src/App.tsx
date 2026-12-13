import { lazy, Suspense, useState, type CSSProperties, type ReactNode } from "react";
import { BrainArt, GlobeArt, RobotArt, SparkArt, TrendArt } from "./Illustrations";

const LearningGuide = lazy(() => import("./LearningGuide"));

const icons = {
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2.4" />
      <rect x="10" y="10" width="4" height="4" rx=".6" />
      <path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
    </>
  ),
  arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
  arrowUp: <path d="M12 20V5m-6 6 6-6 6 6" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  brain: (
    <>
      <path d="M12 6a3 3 0 0 0-5.85-.94A4 4 0 0 0 4.3 12 4 4 0 0 0 7 19a2.7 2.7 0 0 0 5-1.5zm0 0a3 3 0 0 1 5.85-.94A4 4 0 0 1 19.7 12a4 4 0 0 1-2.7 7 2.7 2.7 0 0 1-5-1.5" />
      <path d="M7 10c0 1 1 2 2 2m8-2c0 1-1 2-2 2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bolt: <path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z" />,
  grid: (
    <>
      <rect x="3.5" y="3.5" width="6" height="6" rx="1" />
      <rect x="14.5" y="3.5" width="6" height="6" rx="1" />
      <rect x="3.5" y="14.5" width="6" height="6" rx="1" />
      <rect x="14.5" y="14.5" width="6" height="6" rx="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s7-3 7-10V6l-7-3-7 3v6c0 7 7 10 7 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M5 12h14m-7-7v14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  book: (
    <>
      <path d="M12 6v14m0-14C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1Z" />
      <path d="M6 9h2m-2 4h2m8-4h2m-2 4h2" />
    </>
  ),
  pencil: (
    <>
      <path d="m4 16-1 5 5-1L20 8a2.8 2.8 0 0 0-4-4Zm10-10 4 4M4 16l4 4" />
      <path d="M13 21h8" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4.5 4.5m-13-10h6m-3-3v6" />
    </>
  ),
  captions: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M10 10a2.2 2.2 0 1 0 0 4m7-4a2.2 2.2 0 1 0 0 4" />
    </>
  ),
  sparkle: (
    <path d="M12 2c1.4 6.2 3.8 8.6 10 10-6.2 1.4-8.6 3.8-10 10C10.6 15.8 8.2 13.4 2 12c6.2-1.4 8.6-3.8 10-10Z" />
  ),
};

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

const navItems = [
  ["definicion", "¿Qué es?"],
  ["evolucion", "Evolución"],
  ["aplicaciones", "Aplicaciones"],
  ["importancia", "Importancia"],
];

const milestones = [
  {
    year: "1950",
    name: "Alan Turing",
    text: "Publica «Computing Machinery and Intelligence» y propone el juego de imitación, conocido después como test de Turing. Abre el debate sobre cómo evaluar el comportamiento inteligente de una máquina.",
    source: "Turing, 1950",
  },
  {
    year: "1955–1956",
    name: "Dartmouth",
    text: "La propuesta se redacta en 1955 y el encuentro se celebra en 1956. John McCarthy y sus colaboradores impulsan el término «inteligencia artificial» y la consolidación del campo.",
    source: "McCarthy et al., 1955",
  },
  {
    year: "1958",
    name: "El perceptrón",
    text: "Frank Rosenblatt publica un trabajo sobre un modelo temprano de red neuronal que aprende a clasificar ciertos patrones. No fue la primera idea de una red neuronal, pero sí un hito.",
    source: "Rosenblatt, 1958",
  },
  {
    year: "1959",
    name: "Arthur Samuel",
    text: "Describe programas de damas que mejoran su desempeño mediante experiencia computacional, un aporte al desarrollo del aprendizaje automático.",
    source: "Samuel, 1959",
  },
  {
    year: "1966",
    name: "ELIZA",
    text: "Joseph Weizenbaum presenta un programa que simula una conversación mediante reglas y patrones de texto. Es un antecedente de los agentes conversacionales, pero no comprendía el lenguaje como una persona.",
    source: "Weizenbaum, 1966",
  },
  {
    year: "Años 70 y 80",
    name: "Sistemas expertos e inviernos de la IA",
    text: "Los sistemas expertos representan conocimientos de especialistas para resolver problemas acotados. Las limitaciones técnicas y las expectativas excesivas dan lugar a períodos de menor inversión e interés.",
    source: "Russell y Norvig, 2020",
  },
  {
    year: "1997",
    name: "Deep Blue",
    text: "El sistema de IBM vence al campeón mundial Garry Kasparov en un encuentro bajo controles estándar y demuestra el alcance de la búsqueda computacional y la evaluación de posiciones.",
    source: "IBM, s. f.",
  },
  {
    year: "2012",
    name: "AlexNet",
    text: "La red neuronal convolucional de Krizhevsky, Sutskever y Hinton logra un avance decisivo en el reconocimiento de imágenes e impulsa el aprendizaje profundo, sin haberlo inventado.",
    source: "Krizhevsky et al., 2012",
  },
  {
    year: "2016",
    name: "AlphaGo",
    text: "Combina redes neuronales y búsqueda para lograr un rendimiento sobresaliente en el juego de Go. Muestra el potencial del aprendizaje profundo y por refuerzo.",
    source: "Silver et al., 2016",
  },
  {
    year: "2017",
    name: "Transformer",
    text: "Vaswani y sus colaboradores presentan una arquitectura basada en mecanismos de atención que se convierte en la base de numerosos modelos de lenguaje.",
    source: "Vaswani et al., 2017",
  },
  {
    year: "2020–2021",
    name: "GPT-3 y DALL·E",
    text: "GPT-3 evidencia las capacidades de los modelos de lenguaje a gran escala. DALL·E muestra cómo generar imágenes a partir de descripciones textuales. La IA generativa gana visibilidad pública.",
    source: "Brown et al., 2020; Ramesh et al., 2021",
  },
  {
    year: "2022",
    name: "ChatGPT",
    text: "OpenAI presenta ChatGPT al público el 30 de noviembre. Su interfaz facilita el acceso a los modelos generativos, pero no marca el nacimiento de la IA generativa.",
    source: "OpenAI, 2022",
  },
  {
    year: "2023",
    name: "Orientaciones de UNESCO",
    text: "UNESCO publica orientaciones sobre IA generativa en educación e investigación, con énfasis en derechos, privacidad, agencia humana y validación pedagógica.",
    source: "Miao y Holmes, 2023",
  },
  {
    year: "2024",
    name: "Competencias UNESCO",
    text: "UNESCO publica marcos de competencias para docentes y estudiantes que orientan conocimientos, habilidades y valores para un uso responsable y centrado en las personas.",
    source: "Miao y Cukurova, 2024; Miao et al., 2024",
  },
];

const eras = [
  { label: "1950–1966", start: 0, end: 5 },
  { label: "1970–2016", start: 5, end: 9 },
  { label: "2017–2024", start: 9, end: 14 },
];
const milestoneColors = ["var(--lilac)", "var(--lime)", "var(--orange)", "var(--cyan)"];

const applications = [
  {
    title: "Estudio y práctica",
    icon: "book",
    color: "cyan",
    text: "Explorar conceptos, practicar idiomas y generar preguntas de repaso. Conviene contrastar las respuestas con materiales de clase y fuentes confiables.",
  },
  {
    title: "Apoyo docente",
    icon: "pencil",
    color: "lilac",
    text: "Preparar borradores de clases, materiales y rúbricas, o adaptar lecturas a distintos niveles. El docente revisa los recursos y conserva la responsabilidad de evaluar.",
  },
  {
    title: "Investigación",
    icon: "search",
    color: "orange",
    text: "Explorar temas, localizar documentos y comparar ideas. Los resúmenes y las citas deben comprobarse con las fuentes originales.",
  },
  {
    title: "Accesibilidad",
    icon: "captions",
    color: "lime",
    text: "Apoyar la transcripción, el subtitulado, la traducción y la reformulación. La utilidad depende de cómo responda la herramienta a las necesidades concretas de cada persona.",
  },
] as const;

function Card({
  id,
  className,
  number,
  title,
  icon,
  children,
}: {
  id?: string;
  className: string;
  number: string;
  title: string;
  icon: keyof typeof icons;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className={`card ${className}`}
      aria-labelledby={`heading-${number}`}
    >
      <div className="card-badge">
        <Icon name={icon} size={16} /> {title}
      </div>
      <span className="card-index" aria-hidden="true">
        /{number}
      </span>
      {children}
    </section>
  );
}

function Timeline() {
  const [era, setEra] = useState(0);
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const { start, end } = eras[era];
  const active = preview ?? selected;
  const detail = milestones[active];

  return (
    <Card id="evolucion" className="timeline-card" number="03" title="Línea de tiempo" icon="clock">
      <div className="timeline-heading">
        <div>
          <h2 id="heading-03">La historia de la IA</h2>
          <p>Explora los hitos que marcaron su evolución.</p>
        </div>
        <div className="era-switch" role="group" aria-label="Períodos de la línea de tiempo">
          {eras.map((period, index) => (
            <button
              key={period.label}
              type="button"
              aria-pressed={era === index}
              onClick={() => {
                if (index === era) return;
                setEra(index);
                setSelected(period.start);
                setPreview(null);
              }}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>
      <ol
        className="timeline-track"
        style={{ "--milestone-count": end - start } as CSSProperties}
        onPointerLeave={() => setPreview(null)}
      >
        {milestones.slice(start, end).map((milestone, localIndex) => {
          const index = start + localIndex;
          return (
            <li
              key={milestone.year}
              style={
                { "--point": milestoneColors[index % milestoneColors.length] } as CSSProperties
              }
            >
              <button
                className="milestone"
                type="button"
                aria-pressed={selected === index}
                data-highlighted={active === index}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia("(min-width: 641px)").matches
                  )
                    setPreview(index);
                }}
                onClick={() => {
                  setSelected(index);
                  setPreview(null);
                }}
              >
                <span className="milestone-dot" />
                <span className="milestone-label">
                  <strong>{milestone.year}</strong>
                  <span>{milestone.name}</span>
                </span>
              </button>
              {selected === index && (
                <div className="milestone-mobile">
                  <p>{milestone.text}</p>
                  <cite>{milestone.source}</cite>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div
        className="timeline-detail"
        aria-live="polite"
        style={{ "--point": milestoneColors[active % milestoneColors.length] } as CSSProperties}
      >
        <span className="timeline-detail-year">{detail.year}</span>
        <div>
          <strong>{detail.name}</strong>
          <p>{detail.text}</p>
          <cite>{detail.source}</cite>
        </div>
      </div>
    </Card>
  );
}

function Applications() {
  const [selected, setSelected] = useState(0);
  return (
    <Card
      id="aplicaciones"
      className="applications-card"
      number="04"
      title="Aplicaciones"
      icon="grid"
    >
      <h2 id="heading-04">La IA en la educación</h2>
      <p>Formas de apoyar el aprendizaje y la enseñanza.</p>
      <div className="application-grid" role="group" aria-label="Ámbitos de aplicación">
        {applications.map((application, index) => (
          <button
            key={application.title}
            type="button"
            className={`application ${application.color}`}
            aria-pressed={selected === index}
            aria-controls="application-detail"
            onClick={() => setSelected(index)}
          >
            <span className="application-icon">
              <Icon name={application.icon} size={28} />
            </span>
            <span>{application.title}</span>
          </button>
        ))}
      </div>
      <p className="application-detail" id="application-detail" aria-live="polite">
        {applications[selected].text}
      </p>
    </Card>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="inicio">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <div
          className="site-nav shell"
          onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false);
              document.getElementById("menu-toggle")?.focus();
            }
          }}
        >
          <a className="brand" href="#inicio" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">
              <Icon name="chip" size={22} />
            </span>{" "}
            Atlas<span className="brand-accent">IA</span>
          </a>
          <button
            type="button"
            id="menu-toggle"
            className="menu-toggle"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
          <nav
            id="main-nav"
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Navegación principal"
          >
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="mobile-reflection" href="#ruta" onClick={() => setMenuOpen(false)}>
              Ruta de aprendizaje
            </a>
            <a className="mobile-reflection" href="#reflexion" onClick={() => setMenuOpen(false)}>
              Reflexión final
            </a>
          </nav>
          <a className="header-link" href="#ruta">
            Ruta de aprendizaje <Icon name="arrowDown" size={15} />
          </a>
        </div>
      </header>

      <main className="shell" id="contenido" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span /> GUÍA VISUAL INTERACTIVA
            </p>
            <h1 id="hero-title">
              <span>Inteligencia</span>
              <span>Artificial</span>
              <svg className="title-spark" viewBox="0 0 62 67" fill="none" aria-hidden="true">
                <path
                  d="m13 29 4-17m12 21 20-21m-9 36 17-2"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <p className="hero-subtitle">
              <Icon name="sparkle" size={18} /> Y SU EVOLUCIÓN
            </p>
            <p className="hero-description">
              De los primeros modelos a la IA generativa: qué puede hacer, cómo ha evolucionado y
              qué aporta a la educación.
            </p>
            <a href="#definicion" className="hero-link">
              Empezar a explorar{" "}
              <span>
                <Icon name="arrowDown" size={16} />
              </span>
            </a>
          </div>
          <div className="hero-visual">
            <BrainArt />
            <div className="figure-label" aria-hidden="true">
              <span /> FIG. 01 <b>//</b> CEREBRO + CIRCUITOS
            </div>
          </div>
        </section>

        <div className="board-label" aria-hidden="true">
          <span>
            <Icon name="grid" size={14} /> MAPA DE CONTENIDOS
          </span>
          <span className="board-line" />
          <span>01 — 05</span>
        </div>

        <div className="bento">
          <Card
            id="definicion"
            className="definition-card"
            number="01"
            title="Definición"
            icon="brain"
          >
            <div className="definition-layout">
              <div>
                <h2 id="heading-01">¿Qué es la IA?</h2>
                <p>
                  La <strong>inteligencia artificial</strong> es un campo de la informática que
                  desarrolla sistemas capaces de realizar tareas que suelen requerir capacidades
                  humanas.
                </p>
                <ul className="capability-chips" aria-label="Ejemplos de capacidades">
                  <li>Reconocer patrones</li>
                  <li>Predecir</li>
                  <li>Generar contenido</li>
                </ul>
              </div>
              <RobotArt />
            </div>
            <details className="card-disclosure">
              <summary>
                <Icon name="plus" size={16} /> Ver fundamentos
              </summary>
              <div className="disclosure-body">
                <p>
                  <strong>Datos, algoritmos y modelos.</strong> Los datos son los ejemplos o
                  registros que utiliza el sistema. Un algoritmo ordena los pasos para resolver una
                  tarea. Un modelo es una estructura que produce resultados a partir de reglas o
                  parámetros.
                </p>
                <p>
                  <strong>Entrenamiento e inferencia.</strong> En el aprendizaje automático, el
                  entrenamiento ajusta el modelo con datos. En la inferencia, el modelo ya entrenado
                  produce una salida ante una entrada nueva. El aprendizaje profundo usa redes
                  neuronales con varias capas.
                </p>
                <p>
                  <strong>Reglas, predicción y generación.</strong> Los sistemas de reglas ejecutan
                  instrucciones definidas por especialistas. Los predictivos estiman una clase,
                  probabilidad o valor. Los generativos producen contenido nuevo; algunos, como los
                  grandes modelos de lenguaje, generan texto.
                </p>
                <p>
                  <strong>Una distinción importante:</strong> una respuesta convincente no implica
                  conciencia ni comprensión humana. No toda IA aprende al usarla ni toma decisiones
                  por sí sola.
                </p>
                <cite>OCDE, 2024; Russell y Norvig, 2020; Goodfellow et al., 2016</cite>
              </div>
            </details>
          </Card>

          <Card className="highlight-card" number="02" title="Dato clave" icon="bolt">
            <div className="highlight-copy">
              <h2 id="heading-02">La IA no empezó con ChatGPT.</h2>
              <p>
                Su historia reúne décadas de aportes, con avances, grandes expectativas y períodos
                de menor inversión.
              </p>
            </div>
            <TrendArt />
          </Card>

          <Timeline />
          <Applications />

          <Card
            id="importancia"
            className="importance-card"
            number="05"
            title="Importancia"
            icon="shield"
          >
            <div className="importance-heading">
              <h2 id="heading-05">Un apoyo, no un sustituto</h2>
              <GlobeArt />
            </div>
            <p>
              Su valor depende de cómo se integra a los objetivos educativos y de la orientación
              humana.
            </p>
            <ul className="check-list">
              <li>
                <Icon name="check" size={16} /> Verificar resultados y fuentes.
              </li>
              <li>
                <Icon name="check" size={16} /> Proteger los datos y favorecer la inclusión.
              </li>
              <li>
                <Icon name="check" size={16} /> Mantener el criterio docente y la participación del
                estudiante.
              </li>
            </ul>
          </Card>
        </div>

        <div id="ruta" className="scroll-mt-6" tabIndex={-1}>
          <Suspense
            fallback={
              <p className="my-10 text-sm" role="status">
                Cargando la ruta de aprendizaje…
              </p>
            }
          >
            <LearningGuide />
          </Suspense>
        </div>

        <div className="bento">
          <Card
            id="reflexion"
            className="reflection-card"
            number="06"
            title="Reflexión final"
            icon="sparkle"
          >
            <div>
              <h2 id="heading-06">El criterio sigue siendo humano.</h2>
              <p>
                La inteligencia artificial puede ampliar los recursos para enseñar, aprender,
                investigar y crear, pero no garantiza por sí sola una educación de calidad. El reto
                es comprender sus límites y decidir cuándo su uso aporta valor al aprendizaje.
              </p>
            </div>
            <SparkArt />
          </Card>
        </div>
      </main>

      <footer className="site-footer shell">
        <details className="footer-resources">
          <summary>
            <Icon name="book" size={18} /> Recursos para seguir aprendiendo{" "}
            <Icon name="chevron" size={16} />
          </summary>
          <ul>
            <li>
              <a href="https://www.unesco.org/es/artificial-intelligence/resources">
                UNESCO · Recursos sobre IA <Icon name="external" size={14} />
              </a>
            </li>
            <li>
              <a href="https://oecd.ai/">
                OCDE · Políticas y estudios de IA <Icon name="external" size={14} />
              </a>
            </li>
            <li>
              <a href="https://www.elementsofai.com/es">
                Elementos de IA · Universidad de Helsinki y MinnaLearn{" "}
                <Icon name="external" size={14} />
              </a>
            </li>
          </ul>
        </details>
        <a className="back-top" href="#inicio">
          Volver arriba <Icon name="arrowUp" size={16} />
        </a>
      </footer>
    </div>
  );
}
