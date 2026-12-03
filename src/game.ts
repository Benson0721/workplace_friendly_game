import { questions, type Question } from "./questions";

export const TARGET = 3;

export function createRound(random: () => number = Math.random): Question[] {
  const pool = [...questions];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, TARGET);
}

export type GameState = {
  phase: "ready" | "countdown" | "playing" | "success";
  countdown: number;
  round: Question[];
  index: number;
  streak: number;
  selected: string | null;
};

export type GameAction =
  | { type: "start"; round: Question[] }
  | { type: "tick" }
  | { type: "answer"; answer: string }
  | { type: "next" }
  | { type: "retry"; round: Question[] }
  | { type: "reset" };

export const initialState: GameState = { phase: "ready", countdown: 3, round: [], index: 0, streak: 0, selected: null };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "start": return { ...initialState, phase: "countdown", round: action.round };
    case "tick":
      if (state.phase !== "countdown") return state;
      return state.countdown <= 1 ? { ...state, phase: "playing", countdown: 0 } : { ...state, countdown: state.countdown - 1 };
    case "answer": {
      const question = state.round[state.index];
      if (state.phase !== "playing" || state.selected !== null || !question?.options.some((item) => item.id === action.answer)) return state;
      return { ...state, selected: action.answer, streak: action.answer === question.answer ? state.streak + 1 : 0 };
    }
    case "next":
      if (state.phase !== "playing" || state.selected !== state.round[state.index]?.answer) return state;
      return state.streak === TARGET ? { ...state, phase: "success" } : { ...state, index: state.index + 1, selected: null };
    case "retry":
      if (state.phase !== "playing" || state.selected === null || state.selected === state.round[state.index]?.answer) return state;
      return { ...initialState, phase: "playing", round: action.round, countdown: 0 };
    case "reset": return initialState;
  }
}
