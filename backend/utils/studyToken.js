import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// 스터디 입장 표 (비밀번호를 확인한 사람만 습관 · 집중 API를 쓸 수 있게)
// - 12/13 : 비밀번호는 화면에서만 물어서, API를 직접 부르면 남의 습관을 지우거나 포인트를 쌓을 수 있었음
// - 비밀번호 확인에 성공하면 발급 : "스터디id.만료시각.서명" (서명 = HMAC-SHA256(비밀 키, "스터디id.만료시각"))
// - 서버는 표를 저장하지 않음 (DB 변경 없음) → 서명이 맞고 만료 전이면 통과
// - 비밀 키 : 환경 변수 STUDY_TOKEN_SECRET
//   - 없으면 DB 주소(DATABASE_URL)로 만든 고정 키 : 무료 서버(Render)는 15분 쉬면 잠들었다 다시 켜지는데,
//     켜질 때마다 키가 바뀌면 그전 표가 모두 무효 → 쓰던 중에 비밀번호를 다시 물음 → 다시 켜져도 같은 키
//   - DB 주소는 서버만 아는 값 · 이름표와 함께 HMAC으로 감싸서 DB 주소 자체는 키로 드러나지 않음
//   - DB 주소도 없으면(시험 등) 켤 때마다 새로 만든 임시 키
// 4시간 : 집중은 최대 180분 → 2시간이면 긴 집중을 끝낼 때 비밀번호를 다시 물음
export const STUDY_TOKEN_TTL_MS = 4 * 60 * 60 * 1000; // 4시간
const FALLBACK_KEY_LABEL = "study-forest/study-token/v1";

const secret = process.env.STUDY_TOKEN_SECRET || createFallbackSecret(process.env.DATABASE_URL);

function createFallbackSecret(databaseUrl) {
  console.warn(
    databaseUrl
      ? "[경고] STUDY_TOKEN_SECRET이 없어 DB 주소로 만든 고정 키를 씁니다 (따로 정하는 것을 권장 · .env.example 참고)"
      : "[경고] STUDY_TOKEN_SECRET · DATABASE_URL이 없어 임시 키를 씁니다 (서버를 다시 켜면 입장 표가 모두 무효)",
  );
  return databaseUrl
    ? createHmac("sha256", databaseUrl).update(FALLBACK_KEY_LABEL).digest("hex")
    : randomBytes(32).toString("hex");
}

const sign = (payload) => createHmac("sha256", secret).update(payload).digest("base64url");

// 표 발급 → { token, expiresAt }
export function createStudyToken(studyId, now = Date.now()) {
  const expiresAt = now + STUDY_TOKEN_TTL_MS;
  const payload = `${studyId}.${expiresAt}`;
  return { token: `${payload}.${sign(payload)}`, expiresAt: new Date(expiresAt).toISOString() };
}

// 표 확인 → 스터디 id (모양 · 서명이 틀리거나 만료됐으면 null)
// - 서명 비교는 timingSafeEqual (글자를 하나씩 맞혀 보는 시간 차이 공격 방지)
export function verifyStudyToken(token, now = Date.now()) {
  const match = /^(\d{1,10})\.(\d{1,15})\.([\w-]{43})$/.exec(token ?? "");
  if (!match) {
    return null;
  }
  const [, studyId, expiresAt, signature] = match;
  const expected = Buffer.from(sign(`${studyId}.${expiresAt}`));
  const isValid = timingSafeEqual(Buffer.from(signature), expected);
  return isValid && Number(expiresAt) > now ? Number(studyId) : null;
}
