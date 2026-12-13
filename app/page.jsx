"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AgileCourse from "./agile-course";
import { AGILE_LESSONS } from "../lib/agile";

const COLUMNS = [
  "Backlog",
  "Em andamento",
  "Em testes",
  "Validação de negócio",
  "Concluído",
];

const COLUMN_HINTS = {
  Backlog: "Ideias e tarefas esperando a vez.",
  "Em andamento": "Coluna do dev, construindo a entrega.",
  "Em testes": "QA conferindo com calma e evidência.",
  "Validação de negócio": "Negócio aprovando a regra combinada.",
  Concluído: "Entregue, testado e aprovado.",
};

const CARD_TYPES = ["Tarefa", "Bug", "Caso de teste", "Melhoria"];

const COLUMN_TONES = {
  Backlog: "tom-neutro",
  "Em andamento": "tom-ciano",
  "Em testes": "tom-ambar",
  "Validação de negócio": "tom-violeta",
  Concluído: "tom-verde",
};

const TYPE_TONES = {
  Tarefa: "badge-ciano",
  Bug: "badge-ambar",
  "Caso de teste": "badge-violeta",
  Melhoria: "badge-verde",
};

const PRIORITY_TONES = {
  Baixa: "badge-neutro",
  Média: "badge-neutro",
  Alta: "badge-ambar",
  Crítica: "badge-critica",
};
const PRIORITIES = ["Baixa", "Média", "Alta", "Crítica"];

const emptyCardForm = {
  title: "",
  description: "",
  type: "Tarefa",
  priority: "Média",
  column: "Backlog",
  assigneeId: "",
  tags: "",
  precondition: "",
  testData: "",
  expected: "",
  evidence: "",
};

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Algo deu errado. Tente de novo.");
  }
  return data;
}

function Logo() {
  return (
    <div className="logo" aria-label="Testa Aí Board">
      <span className="logo-marca" aria-hidden="true">{"</>"}</span>
      <span className="logo-texto">
        <span className="logo-nome">
          TESTA AÍ <span>BOARD</span>
        </span>
        <small>QUALIDADE, AUTOMAÇÃO, ESTRATÉGIA</small>
      </span>
    </div>
  );
}

function FamilyLinks({ className = "" }) {
  return (
    <nav className={`familia-links ${className}`} aria-label="Plataformas do Testa ai QA">
      <a href="https://qa-arena-platform.vercel.app" target="_blank" rel="noreferrer">
        QA Lab
      </a>
      <a href="https://qa-arena-lab.vercel.app" target="_blank" rel="noreferrer">
        Arena
      </a>
    </nav>
  );
}

export default function Home() {
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3600);
  }, []);

  useEffect(() => {
    api("/api/bootstrap")
      .then(setData)
      .catch((error) => setLoadError(error.message));
  }, []);

  if (loadError) {
    return (
      <main className="carregando">
        <p>{loadError}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Tentar de novo
        </button>
      </main>
    );
  }

  if (!data) {
    return <main className="carregando">Carregando o Testa Aí Board...</main>;
  }

  return (
    <>
      {data.user ? (
        <Board data={data} setData={setData} showToast={showToast} />
      ) : (
        <Landing setData={setData} showToast={showToast} storage={data.storage} />
      )}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

function Landing({ setData, showToast, storage }) {
  const [view, setView] = useState("home");
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const result = await api(`/api/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(form),
      });
      setData(result);
      showToast(
        mode === "register"
          ? "Conta criada. Seu espaço de treino já está pronto."
          : "Bem-vindo de volta. Bora testar.",
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  if (view === "agile") {
    return (
      <main className="landing agile-landing">
        <header className="landing-topo">
          <Logo />
          <div className="landing-topo-acoes">
            <button className="nav-agile ativo" type="button" onClick={() => setView("agile")}>
              Agile
            </button>
            <FamilyLinks />
            <span className="selo-gratis">100% na faixa</span>
          </div>
        </header>
        <div className="agile-container">
          <AgileCourse
            progress={null}
            loggedIn={false}
            showToast={showToast}
            onBack={() => setView("home")}
            onRequireLogin={() => setView("home")}
          />
        </div>
        <footer className="rodape">
          <span>Testa Aí Board, feito pelo canal Testa ai QA. Testar é cuidar da qualidade.</span>
          <FamilyLinks />
        </footer>
      </main>
    );
  }

  return (
    <main className="landing">
      <header className="landing-topo">
        <Logo />
        <div className="landing-topo-acoes">
          <button className="nav-agile" type="button" onClick={() => setView("agile")}>
            Agile
          </button>
          <FamilyLinks />
          <span className="selo-gratis">100% na faixa</span>
        </div>
      </header>

      <div className="landing-grade">
        <section className="hero">
          <span className="eyebrow-pill">Plataforma de treino QA</span>
          <h1>
            Treine o dia a dia de QA como se fosse <span className="destaque">empresa de verdade</span>.
          </h1>
          <p className="subtitulo">
            Um quadro de tarefas estilo empresa, feito para quem está começando em
            qualidade de software. Crie cards, mova pelo fluxo, reporte bug com
            passo a passo e treine sozinho ou com a sua equipe. Tudo em texto,
            simples e direto, do jeitinho do Testa ai QA.
          </p>

          <div className="beneficios">
            <div className="beneficio">
              <strong>Treino solo ou em equipe</strong>
              <span>Comece no seu espaço pessoal e convide a galera com um código curto.</span>
            </div>
            <div className="beneficio">
              <strong>Fluxo real de trabalho</strong>
              <span>Do backlog até a validação de negócio, passando pela coluna do dev e pelos testes.</span>
            </div>
            <div className="beneficio">
              <strong>Caso de teste completo</strong>
              <span>Pré-condição, dado de teste e resultado esperado em todo card, sem ninguém precisar adivinhar.</span>
            </div>
            <div className="beneficio">
              <strong>Só texto, sem custo</strong>
              <span>Sem foto e sem anexo. A evidência é escrita, como no relatório bem feito.</span>
            </div>
          </div>

          <section className="banner-agile" aria-label="Mini curso Agile em destaque">
            <div>
              <span className="badge badge-ciano">Novo · Mini curso Agile</span>
              <h2>Você está começando agora? Temos um curso aqui de Scrum com Agile.</h2>
              <p>
                Daily, Planning, Review, Retrospectiva, refinamento, PO, PM,
                Scrum Master, dev e QA, tudo explicado de forma simples e ligado
                ao quadro. {AGILE_LESSONS.length} aulas curtas e quiz final.
              </p>
            </div>
            <button className="btn" type="button" onClick={() => setView("agile")}>
              Abrir o mini curso Agile
            </button>
          </section>

          <div className="painel-demo" aria-label="Prévia das colunas do quadro">
            <div className="painel-demo-topo" aria-hidden="true">
              <span />
              <span />
              <span />
              <code>testa-ai-board / quadro</code>
            </div>
            <div className="colunas-demo">
              {COLUMNS.map((column) => (
                <div className="coluna-demo" key={column}>
                  <span className={`ponto ${COLUMN_TONES[column]}`} aria-hidden="true" />
                  <strong>{column}</strong>
                  <small>{COLUMN_HINTS[column]}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-abas">
            <button
              type="button"
              className={mode === "register" ? "ativa" : ""}
              onClick={() => setMode("register")}
            >
              Criar conta
            </button>
            <button
              type="button"
              className={mode === "login" ? "ativa" : ""}
              onClick={() => setMode("login")}
            >
              Entrar
            </button>
          </div>

          <div className="alerta" style={{ marginBottom: 16 }}>
            Cadastro de treino: use um <strong>e-mail fictício</strong>, por exemplo
            maria@exemplo.com, e uma <strong>senha de treino</strong> que você não usa
            em nenhum outro lugar. Nunca coloque sua senha real aqui.
          </div>

          {error && <div className="erro-box">{error}</div>}

          <form onSubmit={submit}>
            {mode === "register" && (
              <div className="campo">
                <label htmlFor="nome">Seu nome ou apelido</label>
                <input
                  id="nome"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Exemplo: Maria QA"
                  autoComplete="name"
                  required
                />
              </div>
            )}
            <div className="campo">
              <label htmlFor="email">E-mail fictício</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="maria@exemplo.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="senha">Senha de treino, de 4 a 32 caracteres</label>
              <input
                id="senha"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Uma senha só para treinar"
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                minLength={4}
                maxLength={32}
                required
              />
            </div>
            <button className="btn" type="submit" disabled={sending}>
              {sending
                ? "Só um instante..."
                : mode === "register"
                  ? "Criar conta e começar a treinar"
                  : "Entrar no quadro"}
            </button>
          </form>
        </section>
      </div>

      <footer className="rodape">
        <span>
          Testa Aí Board, feito pelo canal Testa ai QA. Testar é cuidar da qualidade.
          {storage === "local" && " Modo local de desenvolvimento ativo."}
        </span>
        <FamilyLinks />
      </footer>
    </main>
  );
}

function Board({ data, setData, showToast }) {
  const [view, setView] = useState("board");
  const [activeTeamId, setActiveTeamId] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [dragOver, setDragOver] = useState("");
  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);

  const team = useMemo(() => {
    return (
      data.teams.find((t) => t.id === activeTeamId) ||
      data.teams.find((t) => t.personal) ||
      data.teams[0]
    );
  }, [data.teams, activeTeamId]);

  const teamCards = useMemo(
    () => (team ? data.cards.filter((card) => card.teamId === team.id) : []),
    [data.cards, team],
  );

  const visibleCards = useMemo(() => {
    const term = search.trim().toLowerCase();
    return teamCards.filter((card) => {
      if (typeFilter && card.type !== typeFilter) return false;
      if (assigneeFilter && card.assigneeId !== assigneeFilter) return false;
      if (!term) return true;
      const haystack = [
        card.title,
        card.description,
        card.evidence,
        (card.tags || []).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [teamCards, search, typeFilter, assigneeFilter]);

  const stats = useMemo(
    () => ({
      total: teamCards.length,
      testing: teamCards.filter((c) => c.column === "Em testes").length,
      openBugs: teamCards.filter((c) => c.type === "Bug" && c.column !== "Concluído").length,
      done: teamCards.filter((c) => c.column === "Concluído").length,
    }),
    [teamCards],
  );

  const runAction = useCallback(
    async (payload, successMessage) => {
      setBusy(true);
      try {
        const result = await api("/api/action", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setData(result);
        if (successMessage) showToast(successMessage);
        return result;
      } catch (error) {
        showToast(error.message);
        throw error;
      } finally {
        setBusy(false);
      }
    },
    [setData, showToast],
  );

  async function logout() {
    try {
      await api("/api/auth/logout", { method: "POST", body: "{}" });
    } finally {
      setData({ user: null, teams: [], cards: [], agileProgress: null, storage: data.storage });
      showToast("Você saiu. Até o próximo teste.");
    }
  }

  async function createTeam() {
    const name = window.prompt("Nome da equipe. Exemplo: Turma QA da noite");
    if (!name || !name.trim()) return;
    const result = await runAction(
      { action: "createTeam", name: name.trim() },
      "Equipe criada. Compartilhe o código de convite com a galera.",
    ).catch(() => null);
    if (result) {
      const created = result.teams.find((t) => !t.personal && t.name === name.trim());
      if (created) setActiveTeamId(created.id);
    }
  }

  async function joinTeam() {
    const code = window.prompt("Digite o código de convite da equipe, com 6 caracteres.");
    if (!code || !code.trim()) return;
    const result = await runAction(
      { action: "joinTeam", code: code.trim() },
      "Você entrou na equipe. Bora treinar junto.",
    ).catch(() => null);
    if (result) {
      const joined = result.teams.find(
        (t) => t.code && t.code === code.trim().toUpperCase(),
      );
      if (joined) setActiveTeamId(joined.id);
    }
  }

  async function deleteTeam() {
    if (!team || team.personal) return;
    const ok = window.confirm(
      `Excluir a equipe ${team.name} e todos os cards dela? Essa ação não tem volta.`,
    );
    if (!ok) return;
    await runAction({ action: "deleteTeam", teamId: team.id }, "Equipe excluída.").catch(
      () => null,
    );
    setActiveTeamId(null);
  }

  async function copyCode() {
    if (!team?.code) return;
    try {
      await navigator.clipboard.writeText(team.code);
      showToast("Código de convite copiado.");
    } catch {
      showToast(`Código da equipe: ${team.code}`);
    }
  }

  async function moveCard(card, column) {
    if (card.column === column) return;
    await runAction(
      { action: "moveCard", cardId: card.id, column },
      `Card movido para ${column}.`,
    ).catch(() => null);
  }

  function moveByStep(card, step) {
    const index = COLUMNS.indexOf(card.column);
    const next = COLUMNS[index + step];
    if (next) moveCard(card, next);
  }

  if (!team) {
    return <main className="carregando">Preparando seu espaço de treino...</main>;
  }

  const memberName = (id) =>
    team.members.find((m) => m.id === id)?.name || "Sem responsável";

  return (
    <main className="app">
      <header className="app-topo">
        <Logo />
        <nav className="nav-principal" aria-label="Áreas da plataforma">
          <button
            type="button"
            className={view === "board" ? "ativo" : ""}
            onClick={() => setView("board")}
          >
            Quadro
          </button>
          <button
            type="button"
            className={view === "agile" ? "ativo" : ""}
            onClick={() => setView("agile")}
          >
            Agile
          </button>
        </nav>
        <FamilyLinks className="familia-links-app" />
        <div className="app-acoes">
          {data.storage === "local" && (
            <span className="modo-local">Modo local, produção pede Neon</span>
          )}
          <select
            aria-label="Equipe ou espaço pessoal"
            value={team.id}
            onChange={(e) => setActiveTeamId(e.target.value)}
          >
            {data.teams.map((t) => (
              <option key={t.id} value={t.id}>
                {t.personal ? `${t.name} (só você)` : t.name}
              </option>
            ))}
          </select>
          <button className="btn btn-secundario btn-pequeno" onClick={createTeam} disabled={busy}>
            Nova equipe
          </button>
          <button className="btn btn-secundario btn-pequeno" onClick={joinTeam} disabled={busy}>
            Entrar com código
          </button>
          <span className="usuario-chip">Olá, {data.user.name}</span>
          <button className="btn btn-secundario btn-pequeno" onClick={logout}>
            Sair
          </button>
        </div>
      </header>

      {view === "agile" ? (
        <AgileCourse
          progress={data.agileProgress}
          loggedIn
          runAction={runAction}
          showToast={showToast}
          onBack={() => setView("board")}
        />
      ) : (
        <>
          <section className="banner-agile banner-agile-quadro" aria-label="Mini curso Agile em destaque">
            <div>
              <span className="badge badge-ciano">Mini curso Agile</span>
              <h2>Começando agora? Aprenda Scrum com Agile sem sair da plataforma.</h2>
              <p>
                Papéis, cerimônias, artefatos, QA dentro da sprint e simulação
                completa, com progresso salvo. Você já concluiu{" "}
                {(data.agileProgress?.completedLessonIds || []).length} de {AGILE_LESSONS.length} aulas.
              </p>
            </div>
            <button className="btn" type="button" onClick={() => setView("agile")}>
              Abrir o mini curso Agile
            </button>
          </section>

      <section className="painel-equipe">
        <div>
          <span className="rotulo">{team.personal ? "Espaço pessoal" : "Equipe"}</span>
          <strong>{team.name}</strong>
        </div>
        <div>
          <span className="rotulo">Membros</span>
          <div className="membros">
            {team.members.map((member) => (
              <span className="membro" key={member.id}>
                {member.name}
                {member.id === team.ownerId && !team.personal ? " (dono)" : ""}
              </span>
            ))}
          </div>
        </div>
        {!team.personal && (
          <div>
            <span className="rotulo">Código de convite</span>
            <div className="codigo-convite">
              <code>{team.code}</code>
              <button className="btn btn-secundario btn-pequeno" onClick={copyCode}>
                Copiar
              </button>
            </div>
          </div>
        )}
        {!team.personal && team.isOwner && (
          <div>
            <span className="rotulo">Administração</span>
            <button className="btn btn-perigo btn-pequeno" onClick={deleteTeam} disabled={busy}>
              Excluir equipe
            </button>
          </div>
        )}
      </section>

      <section className="indicadores">
        <div className="indicador">
          <div className="numero">{stats.total}</div>
          <div className="nome">Cards no quadro</div>
        </div>
        <div className="indicador">
          <div className="numero">{stats.testing}</div>
          <div className="nome">Em testes agora</div>
        </div>
        <div className="indicador alerta-numero">
          <div className="numero">{stats.openBugs}</div>
          <div className="nome">Bugs abertos</div>
        </div>
        <div className="indicador">
          <div className="numero">{stats.done}</div>
          <div className="nome">Concluídos</div>
        </div>
      </section>

      <section className="filtros">
        <input
          type="search"
          placeholder="Buscar por título, descrição, etiqueta ou evidência"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar cards"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filtrar por tipo"
        >
          <option value="">Todos os tipos</option>
          {CARD_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select
          value={assigneeFilter}
          onChange={(e) => setAssigneeFilter(e.target.value)}
          aria-label="Filtrar por responsável"
        >
          <option value="">Todos os responsáveis</option>
          {team.members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
        <button
          className="btn"
          onClick={() => setModal({ card: null, column: "Backlog" })}
          disabled={busy}
        >
          Novo card
        </button>
      </section>

      <section className="quadro">
        {COLUMNS.map((column) => {
          const cards = visibleCards.filter((card) => card.column === column);
          return (
            <div
              key={column}
              className={`coluna${dragOver === column ? " sobre" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(column);
              }}
              onDragLeave={() => setDragOver("")}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver("");
                const cardId = e.dataTransfer.getData("text/plain");
                const card = teamCards.find((c) => c.id === cardId);
                if (card) moveCard(card, column);
              }}
            >
              <div className="coluna-topo">
                <h2>
                  <span className={`ponto ${COLUMN_TONES[column]}`} aria-hidden="true" />
                  {column}
                </h2>
                <span className="contagem">{cards.length}</span>
              </div>
              <p className="coluna-dica">{COLUMN_HINTS[column]}</p>

              <div className="lista-cards">
                {cards.map((card) => (
                  <article
                    key={card.id}
                    className={`card${card.type === "Bug" ? " tipo-bug" : ""}`}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/plain", card.id)}
                    onClick={() => setModal({ card, column: card.column })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setModal({ card, column: card.column });
                    }}
                  >
                    <h3>{card.title}</h3>
                    <div className="card-meta">
                      <span className={`badge ${TYPE_TONES[card.type] || "badge-neutro"}`}>
                        {card.type}
                      </span>
                      <span
                        className={`badge ${PRIORITY_TONES[card.priority] || "badge-neutro"}`}
                      >
                        Prioridade {card.priority}
                      </span>
                      {(card.tags || []).map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                      {card.comments?.length > 0 && (
                        <span className="tag">
                          {card.comments.length}{" "}
                          {card.comments.length === 1 ? "comentário" : "comentários"}
                        </span>
                      )}
                    </div>
                    <div className="card-rodape">
                      <span className="responsavel">{memberName(card.assigneeId)}</span>
                      <span className="mover">
                        <button
                          type="button"
                          aria-label="Mover para a coluna anterior"
                          disabled={COLUMNS.indexOf(card.column) === 0 || busy}
                          onClick={(e) => {
                            e.stopPropagation();
                            moveByStep(card, -1);
                          }}
                        >
                          Voltar
                        </button>
                        <button
                          type="button"
                          aria-label="Mover para a próxima coluna"
                          disabled={
                            COLUMNS.indexOf(card.column) === COLUMNS.length - 1 || busy
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            moveByStep(card, 1);
                          }}
                        >
                          Avançar
                        </button>
                      </span>
                    </div>
                  </article>
                ))}

                {cards.length === 0 && (
                  <div className="vazio">
                    {search || typeFilter || assigneeFilter
                      ? "Nenhum card com esse filtro por aqui."
                      : "Nenhum card nesta coluna ainda. Que tal criar o primeiro?"}
                  </div>
                )}
              </div>

              <button
                className="btn-novo-card"
                onClick={() => setModal({ card: null, column })}
                disabled={busy}
              >
                + Novo card em {column}
              </button>
            </div>
          );
        })}
      </section>

        </>
      )}

      <footer className="rodape">
        <span>
          Testa Aí Board, treino de QA do canal Testa ai QA. Qualidade, automação,
          estratégia.
        </span>
        <FamilyLinks />
      </footer>

      {modal && (
        <CardModal
          key={modal.card?.id || `novo-${modal.column}`}
          team={team}
          card={modal.card}
          initialColumn={modal.column}
          currentUser={data.user}
          busy={busy}
          runAction={runAction}
          showToast={showToast}
          onClose={() => setModal(null)}
          latestCard={
            modal.card
              ? data.cards.find((c) => c.id === modal.card.id) || modal.card
              : null
          }
        />
      )}
    </main>
  );
}

function CardModal({
  team,
  card,
  initialColumn,
  busy,
  runAction,
  showToast,
  onClose,
  latestCard,
}) {
  const editing = Boolean(card);
  const [form, setForm] = useState(() =>
    card
      ? {
          title: card.title,
          description: card.description || "",
          type: card.type,
          priority: card.priority,
          column: card.column,
          assigneeId: card.assigneeId || "",
          tags: (card.tags || []).join(", "),
          precondition: card.precondition || "",
          testData: card.testData || "",
          expected: card.expected || "",
          evidence: card.evidence || "",
        }
      : { ...emptyCardForm, column: initialColumn },
  );
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const comments = latestCard?.comments || card?.comments || [];

  function set(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    if (!form.title.trim()) {
      setError("O card precisa de um título.");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await runAction(
          { action: "updateCard", cardId: card.id, card: form },
          "Card atualizado.",
        );
      } else {
        await runAction(
          { action: "createCard", teamId: team.id, card: form },
          "Card criado. Bom treino.",
        );
      }
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    const ok = window.confirm(`Excluir o card "${card.title}"? Essa ação não tem volta.`);
    if (!ok) return;
    setSaving(true);
    try {
      await runAction({ action: "deleteCard", cardId: card.id }, "Card excluído.");
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function sendComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    setSaving(true);
    try {
      await runAction(
        { action: "addComment", cardId: card.id, text: comment.trim() },
        "Comentário publicado.",
      );
      setComment("");
    } catch (err) {
      showToast(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-fundo" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={editing ? "Detalhe do card" : "Novo card"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-topo">
          <h2>{editing ? "Detalhe do card" : "Novo card"}</h2>
          <button className="fechar" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>

        {error && <div className="erro-box">{error}</div>}

        <form onSubmit={save}>
          <div className="campo">
            <label htmlFor="card-titulo">Título</label>
            <input
              id="card-titulo"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Exemplo: Testar recuperação de senha"
              maxLength={140}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="card-descricao">Descrição</label>
            <textarea
              id="card-descricao"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Conte o contexto, o passo a passo e o que precisa ser conferido. Só texto, sem anexo."
            />
          </div>

          <div className="grade-2">
            <div className="campo">
              <label htmlFor="card-tipo">Tipo</label>
              <select
                id="card-tipo"
                value={form.type}
                onChange={(e) => set("type", e.target.value)}
              >
                {CARD_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="card-prioridade">Prioridade</label>
              <select
                id="card-prioridade"
                value={form.priority}
                onChange={(e) => set("priority", e.target.value)}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="card-coluna">Coluna</label>
              <select
                id="card-coluna"
                value={form.column}
                onChange={(e) => set("column", e.target.value)}
              >
                {COLUMNS.map((column) => (
                  <option key={column} value={column}>
                    {column}
                  </option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="card-responsavel">Responsável</label>
              <select
                id="card-responsavel"
                value={form.assigneeId}
                onChange={(e) => set("assigneeId", e.target.value)}
              >
                <option value="">Sem responsável</option>
                {team.members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="campo">
            <label htmlFor="card-etiquetas">Etiquetas, separadas por vírgula</label>
            <input
              id="card-etiquetas"
              value={form.tags}
              onChange={(e) => set("tags", e.target.value)}
              placeholder="login, regressão, mobile"
            />
          </div>

          <div className="trio">
            <h3>Pré-condição, dado de teste e resultado esperado</h3>
            <p>
              Regra de ouro do Testa ai QA: se outra pessoa precisa adivinhar o que
              você pensou, o caso está incompleto. Preencha os três e qualquer pessoa
              consegue executar e chegar à mesma conclusão.
            </p>
            <div className="campo">
              <label htmlFor="card-precondicao">Pré-condição</label>
              <textarea
                id="card-precondicao"
                value={form.precondition}
                onChange={(e) => set("precondition", e.target.value)}
                placeholder="O que precisa estar pronto antes de começar. Exemplo: conta ativa e usuário logado."
              />
            </div>
            <div className="campo">
              <label htmlFor="card-dado">Dado de teste</label>
              <textarea
                id="card-dado"
                value={form.testData}
                onChange={(e) => set("testData", e.target.value)}
                placeholder="Os dados exatos usados no teste. Exemplo: e-mail qa@exemplo.com e senha treino123."
              />
            </div>
            <div className="campo">
              <label htmlFor="card-resultado">Resultado esperado</label>
              <textarea
                id="card-resultado"
                value={form.expected}
                onChange={(e) => set("expected", e.target.value)}
                placeholder="O que deve acontecer se estiver tudo certo, sem deixar margem para interpretação."
              />
            </div>
          </div>

          <div className="campo">
            <label htmlFor="card-evidencia">Evidência em texto</label>
            <textarea
              id="card-evidencia"
              value={form.evidence}
              onChange={(e) => set("evidence", e.target.value)}
              placeholder="Descreva o que você viu, o ambiente, os passos e o resultado. Sem foto e sem anexo, a escrita fecha a evidência."
            />
          </div>

          <div className="modal-acoes">
            <span>
              {editing && (
                <button
                  type="button"
                  className="btn btn-perigo"
                  onClick={remove}
                  disabled={saving || busy}
                >
                  Excluir card
                </button>
              )}
            </span>
            <span style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                className="btn btn-secundario"
                onClick={onClose}
                disabled={saving}
              >
                Cancelar
              </button>
              <button className="btn" type="submit" disabled={saving || busy}>
                {saving ? "Salvando..." : editing ? "Salvar alterações" : "Criar card"}
              </button>
            </span>
          </div>
        </form>

        {editing && (
          <section className="comentarios">
            <h3>Comentários</h3>
            {comments.length === 0 && (
              <div className="vazio">
                Nenhum comentário ainda. Registre aqui a conversa do time, como no dia a dia.
              </div>
            )}
            {comments.map((item) => (
              <div className="comentario" key={item.id}>
                <span className="autor">{item.authorName}</span>
                <span className="data">{formatDate(item.createdAt)}</span>
                <p>{item.text}</p>
              </div>
            ))}
            <form className="novo-comentario" onSubmit={sendComment}>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escreva um comentário em texto. Exemplo: retestei e o bug continua no ambiente de testes."
                aria-label="Novo comentário"
              />
              <span>
                <button className="btn btn-pequeno" type="submit" disabled={saving || busy}>
                  Comentar
                </button>
              </span>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
