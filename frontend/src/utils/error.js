// API 에러 → 화면에 보여 줄 문구 (서버가 보낸 message가 있으면 그대로)
export function getErrorMessage(error, fallback) {
  return error.response?.data?.message ?? fallback;
}

// 없는 스터디 (404) · 주소의 id가 숫자가 아님 (400) → 404 페이지
export function isNotFoundError(error) {
  return [400, 404].includes(error?.response?.status);
}

// 비밀번호가 틀림 (401)
export function isWrongPasswordError(error) {
  return error?.response?.status === 401;
}
