import express from "express";
import * as emojiController from "../controllers/emojiController.js";
import * as focusController from "../controllers/focusController.js";
import * as habitController from "../controllers/habitController.js";
import * as studyController from "../controllers/studyController.js";
import requireStudyToken from "../middlewares/requireStudyToken.js";

const studyRouter = express.Router();

// 스터디 API 주소 → controller 연결 (/studies)
// - requireStudyToken : 비밀번호 확인(6번)에서 받은 입장 표가 있어야 하는 API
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

// 스터디의 습관 (/studies/{studyId}/habits, /studies/{studyId}/habit-records)
studyRouter
  .route("/:studyId/habits")
  .get(habitController.getTodayHabits) // 오늘의 습관 조회
  .put(requireStudyToken, habitController.saveHabits); // 습관 목록 저장
studyRouter.get("/:studyId/habit-records", habitController.getHabitRecords); // 주간 기록표

// 스터디의 응원 이모지 (/studies/{studyId}/emojis)
studyRouter.post("/:studyId/emojis", emojiController.addEmoji); // 이모지 추가

// 스터디의 집중 시작 (/studies/{studyId}/focus-sessions)
studyRouter.post("/:studyId/focus-sessions", requireStudyToken, focusController.startFocus); // 집중 시작

export default studyRouter;
