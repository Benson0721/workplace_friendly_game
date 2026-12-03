import { describe, expect, it } from "vitest";
import { createRound, gameReducer, initialState, TARGET } from "./game";
import { questions } from "./questions";

describe("友善職場題庫", () => {
  it("包含 PDF 的 20 題及有效的選項答案", () => {
    expect(questions).toHaveLength(20);
    expect(new Set(questions.map((question) => question.id)).size).toBe(20);
    expect(questions.filter((question) => question.options.length === 2)).toHaveLength(9);
    expect(questions.filter((question) => question.options.length === 3)).toHaveLength(11);
    questions.forEach((question) => expect(question.options.map((option) => option.id)).toContain(question.answer));
  });

  it("每輪隨機抽三題且不重複", () => {
    const round = createRound(() => 0.5);
    expect(round).toHaveLength(TARGET);
    expect(new Set(round.map((question) => question.id)).size).toBe(TARGET);
  });
});

describe("遊戲狀態", () => {
  it("連續答對三題，手動查看結果後通關並回到準備畫面", () => {
    const round = createRound(() => 0.5);
    let state = gameReducer(initialState, { type: "start", round });
    for (let i = 0; i < 3; i += 1) state = gameReducer(state, { type: "tick" });
    expect(state.phase).toBe("playing");
    for (const question of round) {
      state = gameReducer(state, { type: "answer", answer: question.answer });
      expect(state.phase).toBe("playing");
      state = gameReducer(state, { type: "next" });
    }
    expect(state.phase).toBe("success");
    expect(state.streak).toBe(3);
    expect(gameReducer(state, { type: "reset" })).toEqual(initialState);
  });

  it("答錯後進度歸零，必須手動重新抽題", () => {
    const round = createRound(() => 0.5);
    let state = { ...initialState, phase: "playing" as const, round };
    state = gameReducer(state, { type: "answer", answer: round[0].answer }) as typeof state;
    state = gameReducer(state, { type: "next" }) as typeof state;
    const wrong = round[1].options.find((option) => option.id !== round[1].answer)!;
    state = gameReducer(state, { type: "answer", answer: wrong.id }) as typeof state;
    expect(state.streak).toBe(0);
    expect(gameReducer(state, { type: "next" })).toEqual(state);
    const nextRound = createRound(() => 0);
    const retried = gameReducer(state, { type: "retry", round: nextRound });
    expect(retried).toMatchObject({ phase: "playing", streak: 0, index: 0, selected: null, round: nextRound });
  });
});
