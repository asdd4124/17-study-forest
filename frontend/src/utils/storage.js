// 브라우저 저장소(localStorage · sessionStorage)에 id 목록 읽고 쓰기
// - 저장된 값이 깨졌거나 저장소를 쓸 수 없는 환경이면 빈 목록 (페이지가 멈추지 않도록)

export function readIds(storage, key) {
  try {
    const ids = JSON.parse(storage.getItem(key));
    return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

export function writeIds(storage, key, ids) {
  try {
    storage.setItem(key, JSON.stringify(ids));
  } catch {
    // 저장 공간이 가득 찼거나 저장소를 막아 둔 브라우저 → 저장만 건너뜀
  }
}
