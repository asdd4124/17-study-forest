// 브라우저 저장소(localStorage · sessionStorage)에 JSON 값 읽고 쓰기
// - 저장된 값이 깨졌거나 저장소를 쓸 수 없는 환경이면 빈 값 (페이지가 멈추지 않도록)

export function readJson(storage, key) {
  try {
    return JSON.parse(storage.getItem(key));
  } catch {
    return null;
  }
}

export function writeJson(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // 저장 공간이 가득 찼거나 저장소를 막아 둔 브라우저 → 저장만 건너뜀
  }
}

// id 목록 (정수만)
export function readIds(storage, key) {
  const ids = readJson(storage, key);
  return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
}

export function writeIds(storage, key, ids) {
  writeJson(storage, key, ids);
}
