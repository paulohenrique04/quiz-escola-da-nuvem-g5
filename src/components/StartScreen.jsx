import { useEffect, useState } from "react";
import { MODES } from "../game/reducer.js";
import { QUESTIONS } from "../data/questions.js";
import { play } from "../lib/sound.js";

const MODE_OPTIONS = [
  {
    id: MODES.class,
    title: "Modo turma",
    text: "Errou? O jogo continua. Bom para revisar as 15 perguntas com a sala toda.",
  },
  {
    id: MODES.challenge,
    title: "Modo desafio",
    text: "Errou, acabou. Leva os pontos que juntou até ali.",
  },
];

export default function StartScreen({ onStart }) {
  const [mode, setMode] = useState(MODES.class);

  const start = () => {
    play("correct");
    onStart(mode);
  };

  // Enter começa o jogo
  useEffect(() => {
    const onKey = (event) => {
      // Se o foco está num botão, o Enter já dispara o clique dele
      if (event.key === "Enter" && event.target.tagName !== "BUTTON") start();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <main className="screen start">
      <p className="eyebrow">Grupo 5 · Escola na Nuvem</p>
      <h1 className="start-title">
        Quiz <span>na Nuvem</span>
      </h1>
      <p className="start-subtitle">
        {QUESTIONS.length} perguntas sobre os 13 serviços da AWS da apresentação. Acerte todas e
        chegue a <strong>1 milhão de pontos</strong>.
      </p>

      <div className="mode-picker" role="radiogroup" aria-label="Modo de jogo">
        {MODE_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={mode === option.id}
            className={`mode-card ${mode === option.id ? "is-active" : ""}`}
            onClick={() => setMode(option.id)}
          >
            <strong>{option.title}</strong>
            <span>{option.text}</span>
          </button>
        ))}
      </div>

      <ul className="start-rules">
        <li>
          <b>3 ajudas</b>, uma vez cada: eliminar duas, votação da turma e ajuda da turma
        </li>
        <li>
          Teclado: <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> escolhem, <kbd>Enter</kbd>{" "}
          confirma e avança
        </li>
      </ul>

      <button type="button" className="btn btn-primary btn-large" onClick={start}>
        Começar
      </button>
    </main>
  );
}
