import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { createRound, gameReducer, initialState, TARGET } from "./game";

type Sound = "countdown" | "correct" | "wrong" | "success";
const soundFiles: Record<Sound, { src: string; volume: number }> = {
  countdown: { src: "./sounds/countdown.mp3", volume: 0.64 },
  correct: { src: "./sounds/correct.mp3", volume: 0.68 },
  wrong: { src: "./sounds/wrong.mp3", volume: 0.62 },
  success: { src: "./sounds/game_win.mp3", volume: 0.72 },
};
const soundPreference = "friendly-workplace-sound-enabled";

function useSounds(enabled: boolean) {
  const audioRef = useRef<Partial<Record<Sound, HTMLAudioElement>>>({});
  useEffect(() => {
    const audio = {} as Record<Sound, HTMLAudioElement>;
    (Object.keys(soundFiles) as Sound[]).forEach((name) => {
      const item = new Audio(soundFiles[name].src);
      item.preload = "auto";
      item.volume = soundFiles[name].volume;
      audio[name] = item;
    });
    audioRef.current = audio;
    return () => {
      Object.values(audio).forEach((item) => { item.pause(); item.removeAttribute("src"); item.load(); });
      audioRef.current = {};
    };
  }, []);

  useEffect(() => {
    if (!enabled) Object.values(audioRef.current).forEach((item) => item?.pause());
  }, [enabled]);

  return useCallback((name: Sound) => {
    if (!enabled) return;
    Object.values(audioRef.current).forEach((item) => item?.pause());
    const item = audioRef.current[name];
    if (!item) return;
    item.currentTime = 0;
    void item.play().catch(() => undefined);
  }, [enabled]);
}

function TogetherMark({ small = false }: { small?: boolean }) {
  return (
    <svg className={small ? "together-mark together-mark--small" : "together-mark"} viewBox="0 0 360 330" fill="none" aria-hidden="true">
      <circle cx="180" cy="164" r="144" fill="#e2f2ec" />
      <circle cx="180" cy="164" r="126" stroke="#9ccfc0" strokeWidth="2" strokeDasharray="4 8" />
      <circle cx="130" cy="117" r="46" fill="#f5c966" />
      <circle cx="230" cy="117" r="46" fill="#7fc8b4" />
      <path d="M50 253c0-59 35-103 80-103 25 0 41 10 50 27 9-17 25-27 50-27 45 0 80 44 80 103" stroke="#fff" strokeWidth="30" strokeLinecap="round" />
      <path d="M180 181c-11-10-27-21-27-35 0-9 6-15 14-15 6 0 10 3 13 8 3-5 7-8 13-8 8 0 14 6 14 15 0 14-16 25-27 35Z" fill="#e77b6b" />
      <circle cx="52" cy="89" r="10" fill="#f4bc51" /><circle cx="307" cy="206" r="8" fill="#ef9c8b" />
      <path d="M291 69v22m-11-11h22" stroke="#ed8c7b" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function SoundButton({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return <button className="sound-button" type="button" aria-pressed={enabled} aria-label={enabled ? "關閉音效" : "開啟音效"} onClick={onToggle}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Z" fill="currentColor" />{enabled ? <path d="M16 9a4.5 4.5 0 0 1 0 6m2.5-8a7.5 7.5 0 0 1 0 10" /> : <path d="m16 10 5 5m0-5-5 5" />}</svg>
    <span>{enabled ? "音效開" : "音效關"}</span>
  </button>;
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try { return localStorage.getItem(soundPreference) !== "false"; } catch { return true; }
  });
  const play = useSounds(soundEnabled);

  useEffect(() => {
    if (state.phase !== "countdown") return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), 1000);
    return () => window.clearTimeout(timer);
  }, [state.phase, state.countdown]);

  const toggleSound = () => setSoundEnabled((old) => {
    const next = !old;
    try { localStorage.setItem(soundPreference, String(next)); } catch { /* 儲存被停用時僅使用本次設定。 */ }
    return next;
  });
  const start = () => { play("countdown"); dispatch({ type: "start", round: createRound() }); };
  const question = state.round[state.index];
  const correct = question && state.selected === question.answer;
  const answer = (id: string) => {
    if (state.selected !== null || !question) return;
    play(id === question.answer ? "correct" : "wrong");
    dispatch({ type: "answer", answer: id });
  };
  const next = () => {
    if (state.streak === TARGET) play("success");
    dispatch({ type: "next" });
  };

  return <main className="app-shell">
    <div className="app-window">
      <header className="app-header">
        <div className="brand"><span className="brand-icon" aria-hidden="true">✳</span><div><strong>友善職場</strong><small>知識挑戰</small></div></div>
        <span className="header-message">一起讓職場更美好</span>
        <SoundButton enabled={soundEnabled} onToggle={toggleSound} />
      </header>

      {state.phase === "ready" && <section className="ready screen">
        <div className="ready-copy">
          <span className="eyebrow"><span /> FRIENDLY WORKPLACE QUIZ</span>
          <h1>準備好了嗎<span>？</span></h1>
          <p>一起認識友善職場，<br />連續答對 <strong>3 題</strong>，完成挑戰！</p>
          <button className="primary-button start-button" type="button" onClick={start}>開始挑戰 <span aria-hidden="true">↗</span></button>
        </div>
        <div className="ready-art"><TogetherMark /><span className="art-label">互相尊重・一起成長</span></div>
        <div className="rules-strip"><span className="rules-title">挑戰規則</span><span><b>01</b> 閱讀題目</span><span><b>02</b> 選出答案</span><span><b>03</b> 連對三題通關</span><small>答錯後重新挑戰</small></div>
      </section>}

      {state.phase === "countdown" && <section className="countdown screen" aria-live="assertive">
        <span>挑戰即將開始</span><strong key={state.countdown}>{state.countdown}</strong><p>準備好，一起出發！</p>
      </section>}

      {state.phase === "playing" && question && <section className="quiz screen">
        <div className="quiz-top">
          <div className="progress-copy"><span>YOUR PROGRESS</span><strong>已連續答對 <b>{state.streak}</b>／{TARGET} 題</strong></div>
          <div className="progress-dots" aria-label={`已連續答對 ${state.streak}／${TARGET} 題`}>
            {Array.from({ length: TARGET }, (_, index) => <span key={index} className={index < state.streak ? "done" : index === state.streak ? "current" : ""}>{index < state.streak ? "✓" : index + 1}</span>)}
          </div>
        </div>
        <article className="question-card">
          <div className="card-header"><span>QUESTION {String(state.index + 1).padStart(2, "0")}</span><span className="category">{question.category}</span></div>
          <h1>{question.prompt}</h1>
          <div className={`choices ${question.options.length === 2 ? "choices--boolean" : ""}`} role="group" aria-label="選擇答案">
            {question.options.map((option) => {
              const selected = state.selected === option.id;
              const right = state.selected !== null && option.id === question.answer;
              const wrong = selected && !right;
              return <button type="button" key={option.id} className={`choice ${right ? "choice--right" : ""} ${wrong ? "choice--wrong" : ""}`} disabled={state.selected !== null} onClick={() => answer(option.id)}>
                <span className="choice-letter">{question.options.length === 2 ? (option.id === "yes" ? "○" : "×") : option.id}</span><span className="choice-text">{option.text}</span>{right && <span className="choice-status">✓ 正確答案</span>}{wrong && <span className="choice-status">× 答錯</span>}
              </button>;
            })}
          </div>
          {state.selected !== null && <div className={`answer-footer ${correct ? "answer-footer--right" : "answer-footer--wrong"}`} role="status">
            <div><strong>{correct ? "答對了！" : "答錯了，連續答對題數歸零"}</strong><span>{correct ? (state.streak === TARGET ? "三題都答對了！" : "準備好再進入下一題") : "看看正確答案，再重新挑戰"}</span></div>
            <button type="button" className="primary-button next-button" onClick={correct ? next : () => dispatch({ type: "retry", round: createRound() })}>{correct ? (state.streak === TARGET ? "查看通關結果" : "下一題") : "重新開始"}<span aria-hidden="true">→</span></button>
          </div>}
        </article>
      </section>}

      {state.phase === "success" && <section className="success screen">
        <div className="success-art"><TogetherMark small /><span>CHALLENGE COMPLETE</span></div>
        <div className="success-copy"><span className="success-kicker">✓ 三題全部答對</span><h1>恭喜通關<span>！</span></h1><p>請找工作人員<br /><strong>兌換小禮物</strong></p><button type="button" className="primary-button" onClick={() => dispatch({ type: "reset" })}>重新開始 <span aria-hidden="true">→</span></button></div>
      </section>}
      <footer className="app-footer"><span>友善職場，從你我開始</span><span>桃機活力嘉年華</span></footer>
    </div>
  </main>;
}
