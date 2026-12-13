"use client";

import { useMemo, useState } from "react";
import { AGILE_LESSONS, AGILE_MODULES, AGILE_QUIZ } from "../lib/agile";

const CATEGORIES = ["Todos", "Papéis", "Cerimônias", "Artefatos", "QA na sprint", "Simulação"];

export default function AgileCourse({
  progress,
  loggedIn,
  runAction,
  showToast,
  onBack,
  onRequireLogin,
}) {
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [openLessonId, setOpenLessonId] = useState(AGILE_LESSONS[0]?.id || "");
  const [savingLessonId, setSavingLessonId] = useState("");
  const [answers, setAnswers] = useState({});
  const [savingQuiz, setSavingQuiz] = useState(false);

  const completedIds = progress?.completedLessonIds || [];
  const completedCount = AGILE_LESSONS.filter((lesson) =>
    completedIds.includes(lesson.id),
  ).length;
  const percent = AGILE_LESSONS.length
    ? Math.round((completedCount / AGILE_LESSONS.length) * 100)
    : 0;

  const visibleModules = useMemo(() => {
    const term = search.trim().toLowerCase();
    return AGILE_MODULES.map((module) => {
      const moduleMatches =
        !term ||
        [module.title, module.category, module.summary].join(" ").toLowerCase().includes(term);
      const lessons = module.lessons.filter((lesson) => {
        if (category !== "Todos" && module.category !== category) return false;
        if (!term || moduleMatches) return true;
        const haystack = [
          lesson.title,
          lesson.intro,
          lesson.qaFocus,
          lesson.example,
          ...(lesson.bullets || []),
          ...(lesson.cards || []).flatMap((card) => [card.title, card.text]),
          ...(lesson.timeline || []).flatMap((item) => [item.when, item.text]),
          lesson.ceremony ? Object.values(lesson.ceremony).join(" ") : "",
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(term);
      });
      return { ...module, lessons };
    }).filter((module) => module.lessons.length > 0);
  }, [category, search]);

  const answeredCount = Object.keys(answers).length;
  const score = AGILE_QUIZ.reduce(
    (total, question) => total + (answers[question.id] === question.answer ? 1 : 0),
    0,
  );
  const quizFinished = answeredCount === AGILE_QUIZ.length;

  async function toggleLesson(lesson) {
    if (!loggedIn) {
      onRequireLogin?.();
      return;
    }
    const completed = !completedIds.includes(lesson.id);
    setSavingLessonId(lesson.id);
    try {
      await runAction(
        { action: "setAgileLesson", lessonId: lesson.id, completed },
        completed ? "Aula marcada como concluída. Bom avanço." : "Aula reaberta para revisar.",
      );
    } catch {
      // O toast do quadro já mostra o erro vindo do servidor.
    } finally {
      setSavingLessonId("");
    }
  }

  async function saveQuiz() {
    if (!loggedIn) {
      onRequireLogin?.();
      return;
    }
    setSavingQuiz(true);
    try {
      await runAction(
        { action: "saveAgileQuiz", score, total: AGILE_QUIZ.length },
        "Resultado do quiz salvo no seu progresso.",
      );
    } catch {
      // O toast do quadro já mostra o erro vindo do servidor.
    } finally {
      setSavingQuiz(false);
    }
  }

  return (
    <section className="agile-pagina" aria-label="Mini curso Agile">
      <div className="agile-hero">
        <div>
          <span className="eyebrow-pill">Agile para quem está começando</span>
          <h1>
            Você está começando agora? Temos um curso aqui de{" "}
            <span className="destaque">Scrum com Agile</span>.
          </h1>
          <p>
            Um mini curso direto ao ponto para QA iniciante entender papéis,
            cerimônias, artefatos e o seu lugar dentro da sprint. Sem palavra
            difícil sem explicação e sempre ligando a teoria ao quadro que você
            usa aqui no Testa Aí Board.
          </p>
          <div className="agile-hero-acoes">
            <button className="btn btn-secundario" type="button" onClick={onBack}>
              {loggedIn ? "Voltar ao quadro" : "Voltar para criar conta"}
            </button>
            {!loggedIn && (
              <button className="btn" type="button" onClick={onRequireLogin}>
                Criar conta para salvar progresso
              </button>
            )}
          </div>
        </div>

        <div className="agile-progresso-card">
          <span className="rotulo-agile">Seu progresso</span>
          <strong>
            {loggedIn ? `${completedCount} de ${AGILE_LESSONS.length} aulas` : "Entre para salvar"}
          </strong>
          <div
            className="barra-progresso"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={loggedIn ? percent : 0}
            aria-label="Progresso do mini curso Agile"
          >
            <span style={{ width: `${loggedIn ? percent : 0}%` }} />
          </div>
          <p>
            {loggedIn
              ? percent === 100
                ? "Curso concluído. Agora é praticar no quadro e no quiz final."
                : `${percent}% concluído. Marque cada aula quando terminar de ler.`
              : "Você pode ler a estrutura agora. O progresso e o quiz ficam salvos depois do cadastro de treino."}
          </p>
          {progress?.quizBestScore !== null && progress?.quizBestScore !== undefined && (
            <span className="badge badge-verde">
              Melhor quiz: {progress.quizBestScore} de {progress.quizTotal || AGILE_QUIZ.length}
            </span>
          )}
        </div>
      </div>

      <div className="agile-ferramentas">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por Daily, PO, bug, retrospectiva..."
          aria-label="Buscar no mini curso Agile"
        />
        <div className="agile-filtros" aria-label="Filtrar módulos do curso">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? "ativo" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {visibleModules.length === 0 && (
        <div className="vazio agile-vazio">
          Nenhuma aula com essa busca. Tente Daily, PO, Scrum Master, bug ou sprint.
        </div>
      )}

      {visibleModules.map((module) => {
        const moduleDone = module.lessons.filter((lesson) =>
          completedIds.includes(lesson.id),
        ).length;
        return (
          <section className="agile-modulo" key={module.id}>
            <div className="agile-modulo-topo">
              <span className="agile-numero">{module.number}</span>
              <div>
                <span className="badge badge-ciano">{module.category}</span>
                <h2>{module.title}</h2>
                <p>{module.summary}</p>
              </div>
              <span className="contagem">
                {moduleDone}/{module.lessons.length}
              </span>
            </div>

            <div className="agile-aulas">
              {module.lessons.map((lesson) => {
                const done = completedIds.includes(lesson.id);
                const open = openLessonId === lesson.id;
                return (
                  <article className={`agile-aula${done ? " concluida" : ""}`} key={lesson.id}>
                    <button
                      type="button"
                      className="agile-aula-topo"
                      onClick={() => setOpenLessonId(open ? "" : lesson.id)}
                      aria-expanded={open}
                    >
                      <span className={`agile-check${done ? " feito" : ""}`} aria-hidden="true">
                        {done ? "✓" : ""}
                      </span>
                      <span className="agile-aula-titulo">
                        <strong>{lesson.title}</strong>
                        <small>
                          {lesson.minutes} min de leitura
                          {done ? " · concluída" : ""}
                        </small>
                      </span>
                      <span className="agile-abrir">{open ? "Fechar" : "Abrir"}</span>
                    </button>

                    {open && (
                      <div className="agile-aula-corpo">
                        <p className="agile-intro">{lesson.intro}</p>

                        {lesson.cards && (
                          <div className="agile-cards-papeis">
                            {lesson.cards.map((card) => (
                              <div className="agile-card-papel" key={card.title}>
                                <span className={`badge ${card.tone}`}>{card.badge}</span>
                                <h3>{card.title}</h3>
                                <p>{card.text}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {lesson.ceremony && (
                          <dl className="agile-cerimonia">
                            <div>
                              <dt>Objetivo</dt>
                              <dd>{lesson.ceremony.objective}</dd>
                            </div>
                            <div>
                              <dt>Quem participa</dt>
                              <dd>{lesson.ceremony.participants}</dd>
                            </div>
                            <div>
                              <dt>Duração típica</dt>
                              <dd>{lesson.ceremony.duration}</dd>
                            </div>
                            <div>
                              <dt>Entrada</dt>
                              <dd>{lesson.ceremony.input}</dd>
                            </div>
                            <div>
                              <dt>Saída</dt>
                              <dd>{lesson.ceremony.output}</dd>
                            </div>
                          </dl>
                        )}

                        {lesson.bullets && (
                          <ul className="agile-lista">
                            {lesson.bullets.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}

                        {lesson.timeline && (
                          <ol className="agile-linha-tempo">
                            {lesson.timeline.map((item) => (
                              <li key={item.when}>
                                <strong>{item.when}</strong>
                                <p>{item.text}</p>
                              </li>
                            ))}
                          </ol>
                        )}

                        <div className="agile-qa-foco">
                          <strong>O que o QA faz aqui</strong>
                          <p>{lesson.qaFocus}</p>
                        </div>

                        {lesson.mistake && (
                          <div className="agile-erro-comum">
                            <strong>Erro comum de iniciante</strong>
                            <p>{lesson.mistake}</p>
                          </div>
                        )}

                        {lesson.example && (
                          <blockquote className="agile-exemplo">{lesson.example}</blockquote>
                        )}

                        <button
                          type="button"
                          className={done ? "btn btn-secundario" : "btn"}
                          onClick={() => toggleLesson(lesson)}
                          disabled={savingLessonId === lesson.id}
                        >
                          {!loggedIn
                            ? "Criar conta para marcar progresso"
                            : savingLessonId === lesson.id
                              ? "Salvando..."
                              : done
                                ? "Reabrir aula"
                                : "Marcar aula como concluída"}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="agile-quiz" aria-label="Quiz final do mini curso Agile">
        <span className="eyebrow-pill">Quiz final</span>
        <h2>Confira se o mapa ficou claro</h2>
        <p>
          Seis perguntas rápidas sobre papéis e cerimônias. A correção é imediata,
          com explicação simples. É só treino: sem nota oficial, sem certificado e
          sem promessa de emprego.
        </p>

        <div className="agile-perguntas">
          {AGILE_QUIZ.map((question, index) => {
            const selected = answers[question.id];
            const answered = selected !== undefined;
            return (
              <fieldset className="agile-pergunta" key={question.id}>
                <legend>
                  {index + 1}. {question.question}
                </legend>
                <div className="agile-opcoes">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = selected === optionIndex;
                    const isRight = question.answer === optionIndex;
                    const stateClass = answered
                      ? isRight
                        ? " certa"
                        : isSelected
                          ? " errada"
                          : ""
                      : "";
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`agile-opcao${isSelected ? " selecionada" : ""}${stateClass}`}
                        onClick={() =>
                          setAnswers((current) => ({ ...current, [question.id]: optionIndex }))
                        }
                        aria-pressed={isSelected}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className={selected === question.answer ? "agile-feedback certo" : "agile-feedback"}>
                    {selected === question.answer ? "Isso mesmo. " : "Quase lá. "}
                    {question.explanation}
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="agile-quiz-resultado">
          <strong>
            {quizFinished
              ? `Você acertou ${score} de ${AGILE_QUIZ.length}.`
              : `${answeredCount} de ${AGILE_QUIZ.length} perguntas respondidas.`}
          </strong>
          <span>
            {quizFinished
              ? score === AGILE_QUIZ.length
                ? "Mapa completo. Agora leve isso para o quadro."
                : "Volte nas aulas marcadas pelo tema e tente de novo quando quiser."
              : "Responda todas para ver o resultado final."}
          </span>
          <div className="agile-hero-acoes">
            <button
              type="button"
              className="btn btn-secundario"
              onClick={() => setAnswers({})}
              disabled={answeredCount === 0}
            >
              Refazer quiz
            </button>
            <button
              type="button"
              className="btn"
              onClick={saveQuiz}
              disabled={!quizFinished || savingQuiz}
            >
              {!loggedIn
                ? "Criar conta para salvar resultado"
                : savingQuiz
                  ? "Salvando..."
                  : "Salvar resultado"}
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}
