import express from "express";
import * as studyController from "../controllers/studyController.js";

const studyRouter = express.Router();

// 스터디 API 주소 → controller 연결 (/studies)
studyRouter
  .route("/")
  .get(studyController.getStudyList) // 1. 스터디 목록 조회
  .post(studyController.createStudy); // 3. 스터디 생성

studyRouter
  .route("/:studyId")
  .get(studyController.getStudy) // 2. 스터디 상세 조회
  .patch(studyController.updateStudy) // 4. 스터디 수정
  .delete(studyController.deleteStudy); // 5. 스터디 삭제

studyRouter.post("/:studyId/verify", studyController.verifyPassword); // 6. 비밀번호 확인

export default studyRouter;
