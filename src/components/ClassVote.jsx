import { useEffect } from "react";
import { play } from "../lib/sound.js";

const LETTERS = ["A", "B", "C", "D"];

// Votação da turma: quem apresenta registra os votos (chat, voz ou mão levantada)
// e o placar aparece ao vivo para todo mundo que está vendo a tela.
export default function ClassVote({ question, votes, removed, dispatch }) {
  const total = votes.reduce((sum, count) => sum + count, 0);
  const highest = Math.max(...votes);

  const vote = (option, delta) => {
    if (removed.includes(option)) return;
    if (delta > 0) play("select");
    dispatch({ type: "vote", option, delta });
  };
  const close = () => dispatch({ type: "closeVote" });

  // Teclado: A-D (ou 1-4) somam um voto, Shift + letra tira, Enter ou Esc encerram
  useEffect(() => {
    const onKey = (event) => {
      const key = event.key.toLowerCase();
      const byLetter = ["a", "b", "c", "d"].indexOf(key);
      const byCode = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(event.code);
      const option = byLetter >= 0 ? byLetter : byCode;
      if (option >= 0) {
        event.preventDefault();
        vote(option, event.shiftKey ? -1 : 1);
      } else if (key === "enter" || key === "escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Votação da turma">
      <div className="overlay-card vote-card">
        <p className="eyebrow">Votação da turma</p>
        <h2 className="vote-question">{question.question}</h2>
        <p className="overlay-text">Turma, votem na letra: pelo chat, falando ou levantando a mão.</p>

        <ul className="vote-list">
          {question.options.map((text, option) => {
            const count = votes[option];
            const percent = total > 0 ? Math.round((count / total) * 100) : 0;
            const isRemoved = removed.includes(option);
            const isLeading = total > 0 && count === highest;
            const classes = ["vote-row"];
            if (isRemoved) classes.push("is-removed");
            if (isLeading) classes.push("is-leading");
            return (
              <li key={option} className={classes.join(" ")}>
                <span className="option-letter">{LETTERS[option]}</span>
                <div className="vote-body">
                  <span className="vote-text">{text}</span>
                  <span className="vote-track">
                    <span className="vote-fill" style={{ width: `${percent}%` }} />
                  </span>
                </div>
                <span className="vote-count" aria-live="off">
                  <strong>{count}</strong>
                  <small>{percent}%</small>
                </span>
                <span className="vote-buttons">
                  <button
                    type="button"
                    className="btn btn-step"
                    disabled={isRemoved || count === 0}
                    onClick={() => vote(option, -1)}
                    aria-label={`Tirar um voto da alternativa ${LETTERS[option]}`}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className="btn btn-step"
                    disabled={isRemoved}
                    onClick={() => vote(option, 1)}
                    aria-label={`Somar um voto na alternativa ${LETTERS[option]}`}
                  >
                    +
                  </button>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="vote-footer">
          <p className="vote-total" aria-live="polite">
            <strong>{total}</strong> {total === 1 ? "voto" : "votos"}
          </p>
          <p className="vote-keys">
            <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> somam um voto · <kbd>Shift</kbd> + letra
            tira
          </p>
          <div className="vote-actions">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={total === 0}
              onClick={() => dispatch({ type: "resetVotes" })}
            >
              Zerar
            </button>
            <button type="button" className="btn btn-primary" onClick={close}>
              Encerrar votação
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
