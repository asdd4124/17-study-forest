import { create } from "superstruct";
import * as studyService from "../services/studyService.js";
import { Id, PasswordBody } from "../structs/common.js";
import { CreateStudy, PatchStudy, StudyListQuery } from "../structs/study.js";

// 스터디 요청·응답 처리 (값 검사 → service 호출 → 상태 코드와 함께 응답)
// - create : 형식이 틀리면 StructError → 400, 맞으면 숫자로 바뀐 값 반환
// - req.ip : 비밀번호 확인 횟수를 접속 주소별로 세기 위해 (app.js의 trust proxy 참고)

// 1. 스터디 목록 조회 (GET /studies)
export async function getStudyList(req, res) {
  const query = create(req.query, StudyListQuery);
  const result = await studyService.getStudyList(query);
  res.json(result);
}

// 2. 스터디 상세 조회 (GET /studies/{studyId})
export async function getStudy(req, res) {
  const studyId = create(req.params.studyId, Id);
  const study = await studyService.getStudy(studyId);
  res.json(study);
}

// 3. 스터디 생성 (POST /studies)
export async function createStudy(req, res) {
  const data = create(req.body, CreateStudy);
  const study = await studyService.createStudy(data);
  res.status(201).json(study);
}

// 4. 스터디 수정 (PATCH /studies/{studyId}, 비밀번호 확인)
export async function updateStudy(req, res) {
  const studyId = create(req.params.studyId, Id);
  const data = create(req.body, PatchStudy);
  const study = await studyService.updateStudy(studyId, data, req.ip);
  res.json(study);
}

// 5. 스터디 삭제 (DELETE /studies/{studyId}, 비밀번호 확인)
export async function deleteStudy(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { password } = create(req.body, PasswordBody);
  await studyService.deleteStudy(studyId, password, req.ip);
  res.sendStatus(204);
}

// 6. 비밀번호 확인 (POST /studies/{studyId}/verify, 오늘의 습관·집중 입장 전)
// - 맞으면 입장 표 { token, expiresAt } (습관 · 집중 API를 부를 때 Authorization 헤더로)
export async function verifyPassword(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { password } = create(req.body, PasswordBody);
  const access = await studyService.enterStudy(studyId, password, req.ip);
  res.json(access);
}
