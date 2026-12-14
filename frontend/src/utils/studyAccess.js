import { readJson, writeJson } from "./storage";

// 스터디 입장 표 (비밀번호를 확인하면 서버가 주는 표, sessionStorage : 탭을 닫으면 사라짐)
// - 비밀번호 자체는 저장하지 않고 표만 저장 → 습관 · 집중 API를 부를 때 헤더로 보냄 (api/instance.js)
// - { [스터디 id]: { token, expiresAt } } · 만료 시각(4시간)이 지난 표는 없는 것으로
const STUDY_TOKENS_KEY = "studyTokens";

function readTokens() {
  const tokens = readJson(sessionStorage, STUDY_TOKENS_KEY);
  return tokens && typeof tokens === "object" ? tokens : {};
}

export function getStudyToken(studyId) {
  const access = readTokens()[studyId];
  return access && Date.parse(access.expiresAt) > Date.now() ? access.token : null;
}

export function saveStudyToken(studyId, { token, expiresAt }) {
  writeJson(sessionStorage, STUDY_TOKENS_KEY, { ...readTokens(), [studyId]: { token, expiresAt } });
}

// 삭제한 스터디의 표는 지우기
export function removeStudyToken(studyId) {
  const tokens = readTokens();
  delete tokens[studyId];
  writeJson(sessionStorage, STUDY_TOKENS_KEY, tokens);
}
