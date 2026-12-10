import { useEffect } from "react";
import { QUESTIONS } from "../data/questions.js";
import { formatPoints } from "../lib/format.js";
import { play } from "../lib/sound.js";

function verdict(correct, total) {
  if (correct === total) return "Gabaritou! Um milhão de pontos para a turma.";
  if (correct >= total * 0.8) return "Mandou muito bem! Faltou pouco para o milhão.";
  if (correct >= total * 0.5) return "Bom resultado! Dá para subir mais na próxima.";
  return "Valeu a tentativa! Que tal mais uma rodada?";
}

export default function ResultScreen({ state, onRestart }) {
  const { results, score } = state;
  const correct = results.filter(Boolean).length;
  const total = QUESTIONS.length;
  const perfect = correct === total;

  useEffect(() => {
    play(perfect ? "win" : "correct");
  }, [perfect]);

  return (
    <main className="screen result">
      <p className="eyebrow">Fim de jogo</p>
      <h1 className="result-score">
        {formatPoints(score)} <span>{score >= 1_000_000 ? "de pontos" : "pontos"}</span>
      </h1>
      <p className="result-verdict">{verdict(correct, total)}</p>
      <p className="result-count">
        <strong>{correct}</strong> de {total} respostas certas
        {results.length < total && ` (o jogo parou na pergunta ${results.length})`}
      </p>

      <ol className="review">
        {QUESTIONS.map((question, i) => {
          const status = i >= results.length ? "is-skipped" : results[i] ? "is-correct" : "is-wrong";
          return (
            <li key={i} className={`review-item ${status}`}>
              <span className="review-number">{i + 1}</span>
              <span className="review-service">{question.service}</span>
              <span className="review-mark" aria-hidden="true">
                {status === "is-correct" ? "✓" : status === "is-wrong" ? "✕" : "–"}
              </span>
            </li>
          );
        })}
      </ol>

      <button type="button" className="btn btn-primary btn-large" onClick={onRestart} autoFocus>
        Jogar de novo
      </button>
    </main>
  );
}
