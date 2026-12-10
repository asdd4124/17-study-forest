import { useEffect, useState } from "react";
import { FOCUS_STATUS } from "../constants/focus";

const TICK_MS = 200; // 화면을 다시 그리는 간격 (남은 시간은 시각 차이로 계산 → 탭이 쉬어도 정확)
const MINUTE_MS = 60 * 1000;

// 집중 타이머 (시작 · 일시정지 · 처음으로)
// - remainingMs : 목표 시간 - 지난 시간(일시정지한 동안은 빼고), 목표 시간을 넘으면 음수
function useFocusTimer(targetMinutes) {
  const [status, setStatus] = useState(FOCUS_STATUS.IDLE);
  const [pausedElapsedMs, setPausedElapsedMs] = useState(0); // 마지막 일시정지까지 지난 시간
  const [resumedAt, setResumedAt] = useState(0); // 마지막으로 시작(다시 시작)한 시각
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (status !== FOCUS_STATUS.RUNNING) return;

    const timerId = setInterval(() => {
      setNow(Date.now());
    }, TICK_MS);

    return () => {
      clearInterval(timerId);
    };
  }, [status]);

  const runningMs = status === FOCUS_STATUS.RUNNING ? Math.max(now - resumedAt, 0) : 0;
  const remainingMs = targetMinutes * MINUTE_MS - (pausedElapsedMs + runningMs);

  // 시작 · 일시정지 후 다시 시작
  const start = () => {
    const startedAt = Date.now();
    setResumedAt(startedAt);
    setNow(startedAt);
    setStatus(FOCUS_STATUS.RUNNING);
  };

  const pause = () => {
    setPausedElapsedMs((prev) => prev + (Date.now() - resumedAt));
    setStatus(FOCUS_STATUS.PAUSED);
  };

  // 처음 상태로 (설정한 시간부터)
  const reset = () => {
    setPausedElapsedMs(0);
    setStatus(FOCUS_STATUS.IDLE);
  };

  // 목표 시간이 지났는지 (시작한 뒤에만)
  const isOver = status !== FOCUS_STATUS.IDLE && remainingMs <= 0;

  return { status, remainingMs, isOver, start, pause, reset };
}

export default useFocusTimer;
