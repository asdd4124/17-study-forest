// 횟수 제한 (서버 메모리 · 키마다 정해진 시간 안에 정해진 횟수까지)
// - 키 : 보통 "접속 주소|스터디 id" (clientKey)
// - 서버를 다시 켜면 처음부터 셈 (배포는 Render 1대라 서버 메모리로 충분)
// - 키가 끝없이 쌓이지 않도록 1만 개가 넘으면 시간이 지난 기록부터, 그래도 많으면 가장 오래된 기록부터 지움
const MAX_KEYS = 10000;

// 접속 주소 + 스터디로 셀 때 키
export const clientKey = (ip, studyId) => `${ip}|${studyId}`;

export function createRateLimit({ max, windowMs }) {
  const records = new Map();

  const makeRoom = (now) => {
    for (const [key, record] of records) {
      if (record.resetAt <= now) records.delete(key);
    }
    if (records.size >= MAX_KEYS) records.delete(records.keys().next().value);
  };

  // 이번 요청을 세고, 더 받을 수 없으면 false
  const take = (key, now = Date.now()) => {
    const record = records.get(key);
    if (!record || record.resetAt <= now) {
      if (!record && records.size >= MAX_KEYS) makeRoom(now);
      records.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (record.count >= max) {
      return false;
    }
    record.count += 1;
    return true;
  };

  const clear = (key) => {
    records.delete(key);
  };

  return { take, clear, size: () => records.size };
}
