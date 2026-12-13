// 비밀번호 확인 횟수 제한 (스터디마다 15분에 10번)
// - 12/13 : 틀린 비밀번호를 제한 없이 보낼 수 있었음 (한 사람이 1시간에 약 3만 번)
// - 서버 메모리에 스터디 id별로 셈 (서버를 다시 켜면 처음부터)
// - 확인하기 전에 먼저 세어서, 동시에 여러 번 보내도 10번까지만 확인
// - 맞히면 그 스터디의 기록을 지움
export const MAX_PASSWORD_ATTEMPTS = 10;
export const PASSWORD_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;

const attempts = new Map();

// 이번 확인을 세고, 더 확인할 수 없으면 false
export function takePasswordAttempt(id, now = Date.now()) {
  const record = attempts.get(id);
  if (!record || record.resetAt <= now) {
    attempts.set(id, { count: 1, resetAt: now + PASSWORD_ATTEMPT_WINDOW_MS });
    return true;
  }
  if (record.count >= MAX_PASSWORD_ATTEMPTS) {
    return false;
  }
  record.count += 1;
  return true;
}

// 비밀번호를 맞히면 기록 지우기
export function clearPasswordAttempts(id) {
  attempts.delete(id);
}
