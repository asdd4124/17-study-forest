import instance from "./instance";
import { ORDER_BY, STUDY_PAGE_SIZE } from "../constants/study";

// 1. 스터디 목록 조회 (GET /studies)
// - orderBy : RECENT(최근 순) · OLDEST(오래된 순) · POINTS_DESC(많은 포인트 순) · POINTS_ASC(적은 포인트 순)
// - keyword : 스터디 이름에 포함된 글자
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

// 4. 스터디 수정 (PATCH /studies/{studyId}, 비밀번호가 맞을 때만)
// - study : { password, nickname, name, intro, background } (비밀번호는 확인용, 바뀌지 않음)
export async function updateStudy(studyId, study) {
  const response = await instance.patch(`/studies/${studyId}`, study);
  return response.data; // 수정한 스터디 { id, nickname, name, ... }
}

// 5. 스터디 삭제 (DELETE /studies/{studyId}, 비밀번호가 맞을 때만)
export async function deleteStudy(studyId, password) {
  await instance.delete(`/studies/${studyId}`, { data: { password } });
}

// 6. 비밀번호 확인 (POST /studies/{studyId}/verify, 맞으면 입장 표 · 틀리면 401)
export async function verifyPassword(studyId, password) {
  const response = await instance.post(`/studies/${studyId}/verify`, { password });
  return response.data; // 습관 · 집중 API에 쓰는 입장 표 { token, expiresAt } (4시간)
}
