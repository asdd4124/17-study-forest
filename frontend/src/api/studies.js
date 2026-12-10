import instance from "./instance";
import { ORDER_BY, STUDY_PAGE_SIZE } from "../constants/study";

// 1. 스터디 목록 조회 (GET /studies)
// - orderBy : ORDER_BY.RECENT(최근 순) · ORDER_BY.OLDEST(오래된 순)
export async function getStudies({
  page = 1,
  pageSize = STUDY_PAGE_SIZE,
  orderBy = ORDER_BY.RECENT,
  keyword = "",
} = {}) {
  const response = await instance.get("/studies", {
    params: { page, pageSize, orderBy, keyword },
  });
  return response.data; // { list, totalCount }
}

// 2. 스터디 상세 조회 (GET /studies/{studyId})
export async function getStudy(studyId) {
  const response = await instance.get(`/studies/${studyId}`);
  return response.data; // { id, nickname, name, intro, background, points, emojis, ... }
}

// 3. 스터디 생성 (POST /studies)
// - study : { nickname, name, intro, background, password }
export async function createStudy(study) {
  const response = await instance.post("/studies", study);
  return response.data; // 만든 스터디 { id, nickname, name, ... }
}

// 6. 비밀번호 확인 (POST /studies/{studyId}/verify, 맞으면 204 · 틀리면 401)
export async function verifyPassword(studyId, password) {
  await instance.post(`/studies/${studyId}/verify`, { password });
}
