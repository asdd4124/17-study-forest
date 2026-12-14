// 오늘의 집중 시간 (분, 백엔드 StartFocusSession 규칙과 같게)
export const DEFAULT_FOCUS_MINUTES = 25;
export const FOCUS_MINUTES_MIN = 1;
export const FOCUS_MINUTES_MAX = 180;
// 남은 시간이 이만큼 이하이면 숫자를 빨강으로 (Figma 작동 중 프레임 「00:08」만 빨강)
export const FOCUS_ENDING_MS = 10 * 1000;

// 타이머 상태 (대기 · 진행 · 일시정지)
export const FOCUS_STATUS = {
  IDLE: "idle",
  RUNNING: "running",
  PAUSED: "paused",
};
