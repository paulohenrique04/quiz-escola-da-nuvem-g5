import { useEffect, useReducer, useState } from "react";
import { initialState, reducer } from "./game/reducer.js";
import { setMuted } from "./lib/sound.js";
import StartScreen from "./components/StartScreen.jsx";
import GameScreen from "./components/GameScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [muted, setMutedState] = useState(false);

  // Mantém o módulo de som em sincronia com o botão de som
  useEffect(() => {
    setMuted(muted);
  }, [muted]);

  const toggleMuted = () => setMutedState((value) => !value);

  if (state.screen === "start") {
    return <StartScreen onStart={(mode) => dispatch({ type: "start", mode })} />;
  }
  if (state.screen === "result") {
    return <ResultScreen state={state} onRestart={() => dispatch({ type: "restart" })} />;
  }
  return <GameScreen state={state} dispatch={dispatch} muted={muted} onToggleMuted={toggleMuted} />;
}
