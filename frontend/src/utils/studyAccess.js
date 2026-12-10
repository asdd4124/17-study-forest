import { readIds, writeIds } from "./storage";

// 비밀번호를 확인한 스터디 id 목록 (sessionStorage : 탭을 닫으면 사라짐)
// - 비밀번호 자체는 저장하지 않고 "확인했다"는 표시(id)만 저장
const VERIFIED_STUDIES_KEY = "verifiedStudyIds";

export function getVerifiedStudyIds() {
  return readIds(sessionStorage, VERIFIED_STUDIES_KEY);
}

// 확인한 스터디 추가 → 바뀐 목록 반환
export function saveVerifiedStudy(studyId) {
  const ids = [...getVerifiedStudyIds().filter((id) => id !== studyId), studyId];
  writeIds(sessionStorage, VERIFIED_STUDIES_KEY, ids);
  return ids;
}

// 삭제한 스터디는 목록에서 빼기
export function removeVerifiedStudy(studyId) {
  const ids = getVerifiedStudyIds().filter((id) => id !== studyId);
  writeIds(sessionStorage, VERIFIED_STUDIES_KEY, ids);
}
