// 한국 날짜 계산 (습관 체크는 서버 시간대와 상관없이 한국 날짜 기준)
// - 서버(Render)는 UTC라서 new Date().getDate()를 쓰면 오전 0시~9시 체크가 전날로 저장됨
// - 날짜는 "YYYY-MM-DD" 문자열로 주고받고, DB(DATE)에 넣을 때만 Date로 변환

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// Date → 한국 날짜 문자열 ("2026-12-02")
export function toKstDateString(date) {
  return new Date(date.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);
}

// 오늘 한국 날짜
export function getKstToday() {
  return toKstDateString(new Date());
}

// 날짜 문자열 + days일 ("2026-12-02", 1 → "2026-12-03")
export function addDays(dateString, days) {
  return new Date(Date.parse(`${dateString}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

// 그 주의 월요일 (주간 기록표는 월~일)
export function getWeekStart(dateString) {
  const day = new Date(`${dateString}T00:00:00Z`).getUTCDay(); // 0(일) ~ 6(토)
  return addDays(dateString, day === 0 ? -6 : 1 - day);
}

// DATE 컬럼에 넣을 값 (Prisma @db.Date는 UTC 0시 Date로 주고받음)
export function toDbDate(dateString) {
  return new Date(`${dateString}T00:00:00Z`);
}

// DATE 컬럼 값 → 날짜 문자열
export function fromDbDate(date) {
  return date.toISOString().slice(0, 10);
}

// 한국 날짜의 시작 시각 ("2026-12-02" → 2026-12-02 00:00 KST)
export function toKstStartOfDay(dateString) {
  return new Date(`${dateString}T00:00:00+09:00`);
}
