const DAY_MS = 24 * 60 * 60 * 1000;

// 날짜의 0시 (시각은 버리고 날짜만 비교하려고)
function getStartOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// 스터디를 만든 날부터 며칠째인지 (만든 날 = 1일째)
export function getProgressDays(createdAt) {
  const days = (getStartOfDay(new Date()) - getStartOfDay(new Date(createdAt))) / DAY_MS;
  return Math.round(days) + 1;
}
