import { useEffect, useState } from "react";
import { play } from "../lib/sound.js";

const SECONDS = 20;

// Ajuda da turma: um cronômetro para a sala opinar em voz alta ou levantando a mão
export default function ClassHelp({ onClose }) {
  const [left, setLeft] = useState(SECONDS);

  useEffect(() => {
    if (left <= 0) return undefined;
    const timer = setTimeout(() => {
      setLeft((value) => value - 1);
      if (left <= 6) play("tick");
    }, 1000);
    return () => clearTimeout(timer);
  }, [left]);

  // Enter ou Esc fecham
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Ajuda da turma">
      <div className="overlay-card">
        <p className="eyebrow">Ajuda da turma</p>
        <h2>{left > 0 ? "Turma, qual é a resposta?" : "Tempo esgotado!"}</h2>
        <p className="overlay-text">
          {left > 0 ? "Levantem a mão ou falem a letra: A, B, C ou D." : "Hora de decidir."}
        </p>
        <div className={`countdown ${left <= 5 ? "is-ending" : ""}`} aria-live="off">
          {left}
        </div>
        <button type="button" className="btn btn-primary" onClick={onClose} autoFocus>
          Voltar para a pergunta
        </button>
      </div>
    </div>
  );
}
