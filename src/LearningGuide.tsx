import { useRef, useState } from "react";
import {
  benefits,
  criteria,
  glossary,
  lessons,
  promptParts,
  quizQuestions,
  resources,
  steps,
  type LessonTopic,
} from "./learningContent";
import { platforms } from "./learningTools";
import { SparkArt } from "./Illustrations";
import bibliography from "./bibliography.json";
import "./learningGuide.css";

const symbols = {
  book: (
    <>
      <path d="M12 6v14m0-14C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1Z" />
      <path d="M6 9h2m-2 4h2m8-4h2m-2 4h2" />
    </>
  ),
  right: <path d="M4 12h15m-6-6 6 6-6 6" />,
  left: <path d="M20 12H5m6 6-6-6 6-6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  plus: <path d="M5 12h14m-7-7v14" />,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  retry: <path d="M4 10a8 8 0 1 1 2 8m-2-8V4m0 6h6" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
} as const;

function Glyph({ name, size = 18 }: { name: keyof typeof symbols; size?: number }) {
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
      {symbols[name]}
    </svg>
  );
}

function StepExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div className="guide-feature">
      <div className="guide-choice-row" role="group" aria-label="Etapas del sistema">
        {steps.map(([title], index) => (
          <button
            type="button"
            key={title}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="guide-inset" aria-live="polite">
        <strong>{steps[active][0]}</strong>
        <p>{steps[active][1]}</p>
      </div>
    </div>
  );
}

function PromptExplorer() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="guide-feature">
      <p className="guide-small">
        Selecciona una pieza del prompt para identificarla en el ejemplo.
      </p>
      <div className="guide-choice-row" role="group" aria-label="Piezas del prompt">
        {promptParts.map(([label], index) => (
          <button
            type="button"
            key={label}
            aria-pressed={active === index}
            onClick={() => setActive(active === index ? null : index)}
          >
            {label}
          </button>
        ))}
      </div>
      <blockquote className="guide-inset prompt-example">
        {promptParts.map(([label, text], index) => (
          <span key={label} className={active === index ? "prompt-active" : undefined}>
            {text}{" "}
          </span>
        ))}
      </blockquote>
      {active !== null && (
        <p className="guide-small" role="status">
          {promptParts[active][0]}: {promptParts[active][1]}
        </p>
      )}
    </div>
  );
}

function Checklist() {
  const [checked, setChecked] = useState<boolean[]>(() => criteria.map(() => false));
  const total = checked.filter(Boolean).length;
  return (
    <div className="guide-feature">
      <p className="guide-small" role="status">
        <strong>
          {total} de {criteria.length}
        </strong>{" "}
        criterios revisados
      </p>
      <div className="guide-checklist" role="group" aria-label="Criterios de selección">
        {criteria.map(([label, text], index) => (
          <label key={label}>
            <input
              type="checkbox"
              checked={checked[index]}
              onChange={(event) => {
                const value = event.currentTarget.checked;
                setChecked((items) => items.map((item, i) => (i === index ? value : item)));
              }}
            />
            <span>
              <strong>{label}</strong>
              {text}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function BenefitExplorer() {
  const [active, setActive] = useState(0);
  const [, opportunity, caution] = benefits[active];
  return (
    <div className="guide-feature">
      <div className="guide-choice-row" role="group" aria-label="Beneficios potenciales">
        {benefits.map(([label], index) => (
          <button
            type="button"
            key={label}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="guide-pair" aria-live="polite">
        <div className="guide-inset green">
          <strong>Oportunidad</strong>
          <p>{opportunity}</p>
        </div>
        <div className="guide-inset amber">
          <strong>Precaución</strong>
          <p>{caution}</p>
        </div>
      </div>
    </div>
  );
}

function Glossary() {
  const [query, setQuery] = useState("");
  function normalize(value: string) {
    return value
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .trim();
  }
  const shown = glossary.filter(([term, definition]) =>
    normalize(`${term} ${definition}`).includes(normalize(query)),
  );
  return (
    <div className="guide-feature">
      <label className="guide-search">
        <Glyph name="search" />
        <input
          type="search"
          placeholder="Buscar, por ejemplo: sesgo"
          aria-label="Buscar en el glosario"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      </label>
      <p className="guide-small" role="status">
        {shown.length} {shown.length === 1 ? "término" : "términos"}
      </p>
      {shown.length ? (
        <dl className="guide-definitions">
          {shown.map(([term, definition]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>No encontramos coincidencias. Prueba con otro término.</p>
      )}
    </div>
  );
}

function ToolCatalog({ group }: { group: number }) {
  return (
    <div className="guide-tools">
      {platforms[group].map((tool) => (
        <article className="guide-tool" key={tool.name}>
          <header>
            <img
              src={`${import.meta.env.BASE_URL}platforms/${tool.icon}`}
              width="28"
              height="28"
              loading="lazy"
              alt={`Símbolo oficial de ${tool.name.split(" · ")[0]}`}
            />
            <h5>{tool.name}</h5>
          </header>
          <details>
            <summary>
              Uso y precauciones <Glyph name="plus" size={15} />
            </summary>
            <p>{tool.function}</p>
            <p>
              <strong>En el aula:</strong> {tool.use}
            </p>
            <p>{tool.caution}</p>
          </details>
          <a href={tool.url} className="guide-text-link">
            Sitio oficial <Glyph name="external" size={15} />
            <span className="sr-only"> de {tool.name}</span>
          </a>
        </article>
      ))}
    </div>
  );
}

function Feature({ feature }: { feature: string }) {
  if (feature === "steps") return <StepExplorer />;
  if (feature === "prompt") return <PromptExplorer />;
  if (feature === "criteria") return <Checklist />;
  if (feature === "benefits") return <BenefitExplorer />;
  if (feature === "glossary") return <Glossary />;
  if (feature === "timeline")
    return (
      <a className="guide-text-link" href="#evolucion">
        Ir a la línea de tiempo <Glyph name="right" />
      </a>
    );
  if (feature === "region")
    return (
      <div className="guide-pair">
        <div className="guide-inset">
          <b className="guide-stat">87 %</b>
          <p>utilizaba IA al menos en un área de actividad.</p>
        </div>
        <div className="guide-inset green">
          <b className="guide-stat">26 %</b>
          <p>contaba con una estrategia institucional formal.</p>
        </div>
      </div>
    );
  if (feature.startsWith("tools-")) return <ToolCatalog group={Number(feature.at(-1))} />;
  if (feature.startsWith("resources-"))
    return (
      <ul className="guide-resources">
        {resources[Number(feature.at(-1))].map(([title, description, url]) => (
          <li key={title}>
            <a href={url} className="guide-text-link">
              {title}
              <Glyph name="external" size={16} />
            </a>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    );
  return null;
}

function Topic({
  topic,
  group,
  initiallyOpen,
}: {
  topic: LessonTopic;
  group: string;
  initiallyOpen: boolean;
}) {
  return (
    <details className="guide-topic" name={group} open={initiallyOpen}>
      <summary>
        <span>{topic.title}</span>
        <span className="guide-topic-plus">
          <Glyph name="plus" size={16} />
        </span>
      </summary>
      <div className="guide-topic-body">
        {topic.intro && <p>{topic.intro}</p>}
        {topic.points && (
          <dl className="guide-definitions">
            {topic.points.map(([label, text]) => (
              <div key={label}>
                <dt>
                  <strong>{label}</strong>
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        )}
        {topic.feature && <Feature feature={topic.feature} />}
        {topic.example && (
          <aside className="guide-inset">
            <strong>Ejemplo: {topic.example[0]}</strong>
            <p>{topic.example[1]}</p>
          </aside>
        )}
        {topic.note && (
          <aside className="guide-inset amber">
            <strong>Idea clave: {topic.note[0]}</strong>
            <p>{topic.note[1]}</p>
          </aside>
        )}
      </div>
    </details>
  );
}

function MiniQuiz() {
  const [answers, setAnswers] = useState<Partial<Record<number, number>>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const answered = Object.keys(answers).length;
  const score = quizQuestions.filter(({ correct }, index) => answers[index] === correct).length;

  return (
    <section id="mini-quiz" className="card quiz-card" aria-labelledby="quiz-title" tabIndex={-1}>
      <span className="card-badge" aria-hidden="true">
        <Glyph name="check" size={16} /> Autoevaluación
      </span>
      <h2 id="quiz-title" ref={heading} tabIndex={-1}>
        Mini Quiz
      </h2>
      <p>Elige una respuesta por pregunta. Verás el resultado al instante.</p>
      <div className="quiz-grid">
        {quizQuestions.map(({ question, options, correct, explanation }, index) => {
          const answer = answers[index];
          const locked = answer !== undefined;
          return (
            <div
              className="quiz-question"
              key={question}
              role="group"
              aria-labelledby={`quiz-question-${index}`}
            >
              <h3 id={`quiz-question-${index}`}>{question}</h3>
              <div className="quiz-options">
                {options.map((option, choice) => {
                  const outcome =
                    locked && choice === correct
                      ? "correct"
                      : locked && answer === choice
                        ? "incorrect"
                        : undefined;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={answer === choice}
                      aria-disabled={locked || undefined}
                      data-outcome={outcome}
                      onClick={() =>
                        setAnswers((current) =>
                          current[index] === undefined ? { ...current, [index]: choice } : current,
                        )
                      }
                    >
                      {option}
                      {outcome && (
                        <Glyph name={outcome === "correct" ? "check" : "close"} size={17} />
                      )}
                    </button>
                  );
                })}
              </div>
              <div role="status">
                {locked && (
                  <p className={`quiz-feedback ${answer === correct ? "correct" : "incorrect"}`}>
                    <strong>{answer === correct ? "¡Correcto!" : "Incorrecto."}</strong>{" "}
                    {explanation}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="guide-controls quiz-controls">
        <p>
          {answered === quizQuestions.length
            ? `${score} de ${quizQuestions.length} respuestas correctas.`
            : `${answered} de ${quizQuestions.length} preguntas respondidas.`}
        </p>
        <button
          type="button"
          disabled={answered === 0}
          onClick={() => {
            setAnswers({});
            heading.current?.focus();
          }}
        >
          <Glyph name="retry" size={16} /> Volver a intentarlo
        </button>
      </div>
    </section>
  );
}

function FurtherReading() {
  return (
    <section
      id="fuentes"
      className="card further-reading"
      aria-labelledby="reading-title"
      tabIndex={-1}
    >
      <span className="further-kicker">PARA CONSULTAR MÁS</span>
      <h2 id="reading-title">Síntesis y fuentes</h2>
      <div className="further-topics">
        <details className="guide-topic">
          <summary>
            <span>Síntesis del aprendizaje</span>
            <span className="guide-topic-plus">
              <Glyph name="plus" size={16} />
            </span>
          </summary>
          <div className="guide-topic-body">
            <p>
              La IA amplía las posibilidades de enseñar, aprender, investigar y crear, pero no
              garantiza una educación de calidad.
            </p>
            <ul className="guide-key-points">
              <li>Parte de un objetivo de aprendizaje y protege los derechos y la diversidad.</li>
              <li>
                Conserva la participación del estudiante, el criterio docente y la responsabilidad
                humana.
              </li>
              <li>Decide qué debe verificar una persona y cuándo conviene trabajar sin IA.</li>
            </ul>
          </div>
        </details>
        <details className="guide-topic">
          <summary>
            <span>Referencias bibliográficas</span>
            <span className="guide-topic-plus">
              <Glyph name="plus" size={16} />
            </span>
          </summary>
          <div className="guide-topic-body">
            <ul className="guide-bibliography">
              {bibliography.map(({ citation, url }) => (
                <li key={citation}>
                  {citation}{" "}
                  {url && (
                    <a href={url} aria-label={`Consultar fuente: ${citation}`}>
                      <Glyph name="external" size={15} /> Consultar fuente
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </section>
  );
}

function FinalReflection() {
  return (
    <section
      id="reflexion"
      className="card reflection-card"
      aria-labelledby="reflection-title"
      tabIndex={-1}
    >
      <span className="card-badge">Reflexión final</span>
      <div>
        <h2 id="reflection-title">El criterio sigue siendo humano</h2>
        <p>
          La IA puede sugerir una respuesta. Decidir si es fiable, si ayuda a aprender y cuándo
          conviene prescindir de ella sigue siendo responsabilidad de las personas.
        </p>
      </div>
      <SparkArt />
    </section>
  );
}

export default function LearningGuide() {
  const [active, setActive] = useState(0);
  const [reviewed, setReviewed] = useState<number[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lesson = lessons[active];
  const isReviewed = reviewed.includes(active);
  const formats = ["cyan", "lilac", "lime", "orange"] as const;

  function moveTo(index: number) {
    setActive(index);
    window.requestAnimationFrame(() => headingRef.current?.focus());
  }

  return (
    <>
      <section className="learning-guide" aria-labelledby="guide-title">
        <div className="board-label" aria-hidden="true">
          <span>
            <Glyph name="book" size={15} /> GUÍA EN PROFUNDIDAD
          </span>
          <span className="board-line" />
        </div>
        <header className="guide-heading">
          <div>
            <h2 id="guide-title">Ruta de aprendizaje</h2>
            <p>Explora los temas a tu ritmo y pon a prueba lo aprendido al final.</p>
          </div>
          <div className="guide-meter">
            <span id="guide-progress">
              Capítulos revisados{" "}
              <strong>
                {reviewed.length} / {lessons.length}
              </strong>
            </span>
            <progress
              value={reviewed.length}
              max={lessons.length}
              aria-labelledby="guide-progress"
            />
          </div>
        </header>
        <div className="guide-layout">
          <nav className="guide-index" aria-label="Capítulos de la ruta de aprendizaje">
            <p>ÍNDICE DE CAPÍTULOS</p>
            <ul>
              {lessons.map(({ label }, index) => (
                <li key={label}>
                  <button
                    type="button"
                    aria-current={index === active ? "step" : undefined}
                    aria-controls="guide-content"
                    onClick={() => setActive(index)}
                  >
                    <span
                      className={`guide-index-dot ${formats[index % formats.length]}`}
                      aria-hidden="true"
                    />
                    <span>
                      {index + 1}. {label}
                      {reviewed.includes(index) && <span className="sr-only">, revisado</span>}
                    </span>
                    {reviewed.includes(index) ? (
                      <Glyph name="check" size={16} />
                    ) : index === active ? (
                      <Glyph name="right" size={16} />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <label className="guide-compact-index">
            <span>Elegir capítulo</span>
            <select
              value={active}
              onChange={(event) => setActive(Number(event.currentTarget.value))}
            >
              {lessons.map(({ label }, index) => (
                <option key={label} value={index}>
                  {index + 1}. {label}
                  {reviewed.includes(index) ? " (revisado)" : ""}
                </option>
              ))}
            </select>
          </label>
          <article
            id="guide-content"
            className={`card guide-card ${formats[active % formats.length]}`}
            aria-labelledby="guide-lesson-title"
          >
            <h3 id="guide-lesson-title" tabIndex={-1} ref={headingRef}>
              <span className="card-badge">
                <Glyph name="book" size={16} /> Capítulo {active + 1}
              </span>
              <span className="sr-only">: </span>
              {lesson.title}
            </h3>
            <p className="guide-lead">{lesson.lead}</p>
            <div className="guide-topics" key={active}>
              {lesson.topics.map((topic, index) => (
                <Topic
                  key={topic.title}
                  topic={topic}
                  group={`lesson-${active}`}
                  initiallyOpen={index === 0}
                />
              ))}
              <p className="guide-source">
                <strong>Fuentes:</strong> {lesson.source}
              </p>
            </div>
            <div className="guide-controls">
              <button
                type="button"
                className="guide-done"
                aria-pressed={isReviewed}
                onClick={() =>
                  setReviewed((items) =>
                    isReviewed ? items.filter((index) => index !== active) : [...items, active],
                  )
                }
              >
                <Glyph name="check" size={17} />{" "}
                {isReviewed ? "Capítulo revisado" : "Marcar como revisado"}
              </button>
              <div className="guide-pagination">
                <button
                  type="button"
                  aria-label="Capítulo anterior"
                  disabled={active === 0}
                  onClick={() => moveTo(active - 1)}
                >
                  <Glyph name="left" size={17} />
                </button>
                {active < lessons.length - 1 ? (
                  <button type="button" onClick={() => moveTo(active + 1)}>
                    Siguiente <Glyph name="right" size={17} />
                  </button>
                ) : (
                  <a href="#mini-quiz">
                    Ir al Mini Quiz <Glyph name="right" size={17} />
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>
      <MiniQuiz />
      <FurtherReading />
      <FinalReflection />
    </>
  );
}
