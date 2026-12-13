import { createRateLimit } from "./rateLimit.js";

// 비밀번호 확인 횟수 제한 (접속 주소(IP) + 스터디마다 15분에 10번)
// - 12/13 : 틀린 비밀번호를 제한 없이 보낼 수 있었음 (한 사람이 1시간에 약 3만 번)
// - 스터디로만 세면 남이 일부러 10번 틀릴 때 주인도 15분 잠김 → 접속 주소 + 스터디로 셈
// - 확인하기 전에 먼저 세어서, 동시에 여러 번 보내도 10번까지만 확인
// - 맞히면 그 주소 · 스터디의 기록을 지움
export const MAX_PASSWORD_ATTEMPTS = 10;
export const PASSWORD_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;

const attempts = createRateLimit({
  max: MAX_PASSWORD_ATTEMPTS,
  windowMs: PASSWORD_ATTEMPT_WINDOW_MS,
});

const keyOf = (ip, studyId) => `${ip}|${studyId}`;

// 이번 확인을 세고, 더 확인할 수 없으면 false
export function takePasswordAttempt(ip, studyId) {
  return attempts.take(keyOf(ip, studyId));
}

// 비밀번호를 맞히면 기록 지우기
export function clearPasswordAttempts(ip, studyId) {
  attempts.clear(keyOf(ip, studyId));
}
