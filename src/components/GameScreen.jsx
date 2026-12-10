import { useEffect } from "react";
import { POINTS, QUESTIONS, STAGES } from "../data/questions.js";
import { pickTwoWrong } from "../game/reducer.js";
import { formatPoints } from "../lib/format.js";
import { play } from "../lib/sound.js";
import Ladder from "./Ladder.jsx";
import ClassHelp from "./ClassHelp.jsx";
import ClassVote from "./ClassVote.jsx";

const LETTERS = ["A", "B", "C", "D"];
const REVEAL_DELAY_MS = 1600; // suspense entre confirmar e mostrar o resultado

export default function GameScreen({ state, dispatch, muted, onToggleMuted }) {
  const { index, selected, phase, removed, lifelines, votes, voteOpen, classHelpOpen, results } = state;
  const question = QUESTIONS[index];
  const stage = STAGES[question.stage];
  const isRevealed = phase === "revealed";
  const wasCorrect = isRevealed && results[index];
  const isLast = index === QUESTIONS.length - 1;
  const endsNow = isLast || (state.mode === "challenge" && isRevealed && !wasCorrect);

  // Resultado da votação da turma, mostrado nas alternativas depois que a votação fecha
  const totalVotes = votes ? votes.reduce((sum, count) => sum + count, 0) : 0;
  const topVotes = votes ? Math.max(...votes) : 0;
  const votePercent = (option) => Math.round((votes[option] / totalVotes) * 100);

  const select = (option) => {
    if (phase !== "choosing" || removed.includes(option)) return;
    play("select");
    dispatch({ type: "select", option });
  };
  const confirm = () => dispatch({ type: "confirm" });
  const next = () => dispatch({ type: "next" });

  // Depois de confirmar, segura o suspense e então revela
  useEffect(() => {
    if (phase !== "locked") return undefined;
    play("lock");
    const timer = setTimeout(() => dispatch({ type: "reveal" }), REVEAL_DELAY_MS);
    return () => clearTimeout(timer);
  }, [phase, dispatch]);

  // Som de acerto ou erro na revelação
  useEffect(() => {
    if (phase === "revealed") play(results[index] ? "correct" : "wrong");
  }, [phase, results, index]);

  // Atalhos de teclado: A-D ou 1-4 escolhem, Enter confirma e avança
  useEffect(() => {
    const onKey = (event) => {
      if (classHelpOpen || voteOpen) return;
      const key = event.key.toLowerCase();
      const byLetter = ["a", "b", "c", "d"].indexOf(key);
      const byNumber = ["1", "2", "3", "4"].indexOf(key);
      const option = byLetter >= 0 ? byLetter : byNumber;
      if (option >= 0) {
        select(option);
      } else if (key === "enter") {
        // preventDefault evita que o Enter também "clique" no botão que estiver em foco
        event.preventDefault();
        if (phase === "choosing") confirm();
        else if (phase === "revealed") next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const optionClass = (option) => {
    const classes = ["option"];
    if (removed.includes(option)) classes.push("is-removed");
    if (isRevealed) {
      if (option === question.answer) classes.push("is-correct");
      else if (option === selected) classes.push("is-wrong");
      else classes.push("is-dimmed");
    } else if (option === selected) {
      classes.push(phase === "locked" ? "is-locked" : "is-selected");
    }
    return classes.join(" ");
  };

  return (
    <div className="screen game">
      <div className="game-main">
        <header className="topbar">
          <div className="brand">
            Quiz <span>na Nuvem</span>
          </div>
          <div className="progress">
            Pergunta <strong>{index + 1}</strong> de {QUESTIONS.length}
            <span className="worth">vale {formatPoints(POINTS[index])}</span>
          </div>
          <div className="topbar-right">
            <div className="score" aria-live="polite">
              <small>Pontos</small>
              <strong>{formatPoints(state.score)}</strong>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={onToggleMuted}
              aria-pressed={muted}
              title={muted ? "Ligar o som" : "Desligar o som"}
            >
              {muted ? "Som: desligado" : "Som: ligado"}
            </button>
          </div>
        </header>

        <section className="question-card" key={index}>
          <h1>{question.question}</h1>
        </section>

        <div className="options" role="group" aria-label="Alternativas">
          {question.options.map((text, option) => (
            <button
              key={option}
              type="button"
              className={optionClass(option)}
              disabled={phase !== "choosing" || removed.includes(option)}
              aria-pressed={selected === option}
              onClick={() => select(option)}
            >
              <span className="option-letter">{LETTERS[option]}</span>
              <span className="option-text">{text}</span>
              {totalVotes > 0 && (
                <span
                  className={`option-votes ${votes[option] === topVotes ? "is-leading" : ""}`}
                  title={`${votes[option]} de ${totalVotes} votos da turma`}
                >
                  <strong>{votePercent(option)}%</strong>
                  <small>da turma</small>
                </span>
              )}
            </button>
          ))}
        </div>

        <footer className="bottom">
          {isRevealed ? (
            <div className={`reveal ${wasCorrect ? "is-correct" : "is-wrong"}`} aria-live="polite">
              {question.icon && <img className="reveal-icon" src={question.icon} alt="" />}
              <div className="reveal-body">
                <p className="reveal-verdict">
                  {wasCorrect
                    ? `Resposta certa! +${formatPoints(POINTS[index])}`
                    : `Não foi dessa vez. A resposta certa é a ${LETTERS[question.answer]}.`}
                </p>
                <p className="reveal-text">{question.explanation}</p>
                <p className="reveal-meta">
                  <span className="stage-chip" style={{ "--stage": stage.color }}>
                    {stage.label}
                  </span>
                  <span>{question.service}</span>
                </p>
              </div>
              <button type="button" className="btn btn-primary" onClick={next} autoFocus>
                {endsNow ? "Ver resultado" : "Próxima pergunta"}
              </button>
            </div>
          ) : (
            <>
              <div className="lifelines">
                <span className="lifelines-label">Ajudas</span>
                <button
                  type="button"
                  className="btn btn-lifeline"
                  disabled={!lifelines.fifty || phase !== "choosing"}
                  onClick={() => dispatch({ type: "useFifty", remove: pickTwoWrong(question) })}
                >
                  Eliminar duas
                </button>
                <button
                  type="button"
                  className="btn btn-lifeline"
                  disabled={(!lifelines.vote && votes === null) || phase !== "choosing"}
                  onClick={() => dispatch({ type: "openVote" })}
                >
                  {votes !== null ? "Reabrir votação" : "Votação da turma"}
                </button>
                <button
                  type="button"
                  className="btn btn-lifeline"
                  disabled={!lifelines.classHelp || phase !== "choosing"}
                  onClick={() => dispatch({ type: "openClassHelp" })}
                >
                  Ajuda da turma
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={selected === null || phase !== "choosing"}
                onClick={confirm}
              >
                {phase === "locked" ? "Conferindo…" : "Confirmar resposta"}
              </button>
            </>
          )}
        </footer>
      </div>

      <Ladder index={index} results={results} />

      {classHelpOpen && <ClassHelp onClose={() => dispatch({ type: "closeClassHelp" })} />}
      {voteOpen && (
        <ClassVote question={question} votes={votes} removed={removed} dispatch={dispatch} />
      )}
    </div>
  );
}
