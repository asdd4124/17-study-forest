const DAY_MS = 24 * 60 * 60 * 1000;
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

// 날짜의 0시 (시각은 버리고 날짜만 비교하려고)
function getStartOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// 스터디를 만든 날부터 며칠째인지 (만든 날 = 1일째)
export function getProgressDays(createdAt) {
  const days = (getStartOfDay(new Date()) - getStartOfDay(new Date(createdAt))) / DAY_MS;
  return Math.round(days) + 1;
}

// 날짜 → "2026-12-11"
export function formatDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// 한국 날짜 → "2026-12-11" (브라우저 시간대와 상관없이)
// - 습관 체크의 '오늘'은 서버가 한국 날짜로 정함 → 화면도 같은 기준으로 날짜가 바뀐 것을 알아차림
export function formatKstDate(date) {
  return new Date(date.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);
}

// 시각 → "오후 3:06"
const TIME_FORMAT = new Intl.DateTimeFormat("ko-KR", { hour: "numeric", minute: "2-digit" });

// 현재 시간 → "2026-12-11 오후 3:06"
export function formatCurrentTime(date) {
  return `${formatDate(date)} ${TIME_FORMAT.format(date)}`;
}

// 집중 타이머 시간 → "25:00", 시간이 지나면 "-00:08" (분은 60을 넘어도 그대로 "120:00")
export function formatTimer(ms) {
  const isOver = ms < 0;
  const seconds = isOver ? Math.floor(-ms / 1000) : Math.ceil(ms / 1000);
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");
  return `${isOver && seconds > 0 ? "-" : ""}${minutes}:${rest}`;
}
