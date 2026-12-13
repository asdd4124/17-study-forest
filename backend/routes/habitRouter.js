import express from "express";
import * as habitController from "../controllers/habitController.js";
import requireStudyToken from "../middlewares/requireStudyToken.js";

const habitRouter = express.Router();

// 습관 체크 API (/habits/{habitId}/check, 날짜는 서버가 한국 날짜로 계산, 입장 표 필요)
habitRouter
  .route("/:habitId/check")
  .put(requireStudyToken, habitController.checkHabit) // 오늘 체크
  .delete(requireStudyToken, habitController.uncheckHabit); // 오늘 체크 해제

export default habitRouter;
