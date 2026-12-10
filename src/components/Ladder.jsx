import { LADDER } from "../data/questions.js";
import { formatPoints } from "../lib/format.js";

// Escada de pontos: o degrau de cima é a última pergunta
export default function Ladder({ index, results }) {
  const rungs = LADDER.map((total, i) => ({ total, i })).reverse();

  return (
    <aside className="ladder" aria-label="Escada de pontos">
      <ol>
        {rungs.map(({ total, i }) => {
          const answered = i < results.length;
          const status = answered ? (results[i] ? "is-correct" : "is-wrong") : i === index ? "is-current" : "";
          return (
            <li key={i} className={`rung ${status}`} aria-current={i === index ? "step" : undefined}>
              <span className="rung-number">{i + 1}</span>
              <span className="rung-total">{formatPoints(total)}</span>
              <span className="rung-mark" aria-hidden="true">
                {answered ? (results[i] ? "✓" : "✕") : ""}
              </span>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
