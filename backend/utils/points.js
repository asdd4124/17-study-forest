// 집중 포인트 계산 (기본 3점 + 10분마다 1점)
// - 예: 25분 → 5점, 60분 → 9점
export const BASE_POINTS = 3;

export function calculateFocusPoints(targetMinutes) {
  return BASE_POINTS + Math.floor(targetMinutes / 10);
}
