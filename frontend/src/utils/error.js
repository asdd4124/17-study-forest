// 없는 스터디 (404) · 주소의 id가 숫자가 아님 (400) → 404 페이지
export function isNotFoundError(error) {
  return [400, 404].includes(error?.response?.status);
}
