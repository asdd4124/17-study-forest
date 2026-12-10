import { RECENT_STUDY_MAX } from "../constants/study";
import { readIds, writeIds } from "./storage";

// 최근 조회한 스터디 id 목록 (localStorage, 최근에 본 스터디가 앞)
const RECENT_STUDIES_KEY = "recentStudyIds";

export function getRecentStudyIds() {
  return readIds(localStorage, RECENT_STUDIES_KEY);
}

// 스터디 상세를 볼 때마다 맨 앞으로 (같은 스터디는 한 번만, 최대 3개)
export function saveRecentStudy(studyId) {
  const ids = getRecentStudyIds().filter((id) => id !== studyId);
  writeIds(localStorage, RECENT_STUDIES_KEY, [studyId, ...ids].slice(0, RECENT_STUDY_MAX));
}

// 삭제된 스터디는 최근 목록에서도 빼기
export function removeRecentStudy(studyId) {
  const ids = getRecentStudyIds().filter((id) => id !== studyId);
  writeIds(localStorage, RECENT_STUDIES_KEY, ids);
}
