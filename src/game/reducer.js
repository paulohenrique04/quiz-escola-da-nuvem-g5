// Estado do jogo e as transições possíveis (função pura, fácil de testar).
import { POINTS, QUESTIONS } from "../data/questions.js";

export const MODES = {
  class: "class", // modo turma: errar não encerra o jogo
  challenge: "challenge", // modo desafio: errou, acabou
};

export const initialState = {
  screen: "start", // start | playing | result
  mode: MODES.class,
  index: 0,
  selected: null,
  phase: "choosing", // choosing | locked | revealed
  results: [], // true/false para cada pergunta já respondida
  score: 0,
  lifelines: { fifty: true, vote: true, classHelp: true },
  removed: [], // alternativas eliminadas na pergunta atual
  votes: null, // votos da turma na pergunta atual (um número por alternativa) ou null se não houve votação
  voteOpen: false,
  classHelpOpen: false,
};

function questionState() {
  return {
    selected: null,
    phase: "choosing",
    removed: [],
    votes: null,
    voteOpen: false,
    classHelpOpen: false,
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case "start":
      return { ...initialState, screen: "playing", mode: action.mode };

    case "select":
      if (state.phase !== "choosing" || state.removed.includes(action.option)) return state;
      return { ...state, selected: action.option };

    case "confirm":
      if (state.phase !== "choosing" || state.selected === null) return state;
      return { ...state, phase: "locked", classHelpOpen: false, voteOpen: false };

    case "reveal": {
      if (state.phase !== "locked") return state;
      const correct = state.selected === QUESTIONS[state.index].answer;
      return {
        ...state,
        phase: "revealed",
        results: [...state.results, correct],
        score: state.score + (correct ? POINTS[state.index] : 0),
      };
    }

    case "next": {
      if (state.phase !== "revealed") return state;
      const lastCorrect = state.results[state.results.length - 1];
      const isLast = state.index === QUESTIONS.length - 1;
      const gameOver = isLast || (state.mode === MODES.challenge && !lastCorrect);
      if (gameOver) return { ...state, screen: "result" };
      return { ...state, ...questionState(), index: state.index + 1 };
    }

    case "useFifty":
      // As duas alternativas erradas a eliminar vêm prontas na ação (o sorteio fica fora do reducer)
      if (state.phase !== "choosing" || !state.lifelines.fifty) return state;
      return {
        ...state,
        lifelines: { ...state.lifelines, fifty: false },
        removed: action.remove,
        selected: action.remove.includes(state.selected) ? null : state.selected,
      };

    case "openVote":
      if (state.phase !== "choosing") return state;
      // Na mesma pergunta, a votação já usada pode ser reaberta (fechou sem querer, chegou voto atrasado)
      if (state.votes !== null) return { ...state, voteOpen: true };
      if (!state.lifelines.vote) return state;
      return {
        ...state,
        lifelines: { ...state.lifelines, vote: false },
        votes: QUESTIONS[state.index].options.map(() => 0),
        voteOpen: true,
      };

    case "vote": {
      // delta é +1 ou -1; alternativa eliminada não recebe voto e a contagem não fica negativa
      if (!state.voteOpen || state.removed.includes(action.option)) return state;
      const votes = state.votes.map((count, option) =>
        option === action.option ? Math.max(0, count + action.delta) : count,
      );
      return { ...state, votes };
    }

    case "resetVotes":
      if (!state.voteOpen) return state;
      return { ...state, votes: state.votes.map(() => 0) };

    case "closeVote":
      return { ...state, voteOpen: false };

    case "openClassHelp":
      if (state.phase !== "choosing" || !state.lifelines.classHelp) return state;
      return { ...state, lifelines: { ...state.lifelines, classHelp: false }, classHelpOpen: true };

    case "closeClassHelp":
      return { ...state, classHelpOpen: false };

    case "restart":
      return initialState;

    default:
      return state;
  }
}

// Sorteia duas alternativas erradas para a ajuda "Eliminar duas"
export function pickTwoWrong(question) {
  const wrong = question.options.map((_, i) => i).filter((i) => i !== question.answer);
  const keep = wrong[Math.floor(Math.random() * wrong.length)];
  return wrong.filter((i) => i !== keep);
}
