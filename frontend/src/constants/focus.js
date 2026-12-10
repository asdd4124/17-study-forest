// 오늘의 집중 시간 (분, 백엔드 StartFocusSession 규칙과 같게)
export const DEFAULT_FOCUS_MINUTES = 25;
export const FOCUS_MINUTES_MIN = 1;
export const FOCUS_MINUTES_MAX = 180;

// 타이머 상태 (대기 · 진행 · 일시정지)
export const FOCUS_STATUS = {
  IDLE: "idle",
  RUNNING: "running",
  PAUSED: "paused",
};
