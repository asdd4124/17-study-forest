import { coerce, integer, nonempty, object, pattern, refine, size, string } from "superstruct";

// 여러 API에서 같이 쓰는 요청 값 검사 규칙
// - 주소의 id, 쿼리 값은 항상 문자열로 오므로 숫자로 바꾼 뒤 검사 (coerce)

export const MAX_INTEGER = 2147483647; // PostgreSQL INTEGER 최대값 (넘으면 DB 오류 → 500)

// 숫자로만 된 문자열 → 정수 ("abc", "1.5", "0x2", "1e1"은 바꾸지 않아서 400)
export const IntegerString = coerce(integer(), pattern(string(), /^\d+$/), Number);

// 주소의 id (1 이상의 정수)
export const Id = size(IntegerString, 1, MAX_INTEGER);

// 날짜 문자열 ("2026-12-02", 2000~2099년의 실제 있는 날짜만)
// - 없는 날짜는 그대로 계산하면 다른 날로 바뀌거나("2026-02-30" → 3월 2일) 서버 오류("2026-13-01") → 400
export const DateString = refine(
  pattern(string(), /^20\d{2}-\d{2}-\d{2}$/),
  "DateString",
  (value) => {
    const time = Date.parse(`${value}T00:00:00Z`);
    return !Number.isNaN(time) && new Date(time).toISOString().startsWith(value);
  },
);

// 비밀번호 확인 body (수정·삭제·입장 확인 공통)
export const PasswordBody = object({
  password: nonempty(string()),
});
