import { create } from "superstruct";
import * as habitService from "../services/habitService.js";
import { Id } from "../structs/common.js";
import { HabitRecordQuery, SaveHabits } from "../structs/habit.js";

// 습관 요청·응답 처리
// - 저장 · 체크 · 체크 해제는 입장 표가 있어야 함 (req.studyAccessId : middlewares/requireStudyToken.js)

// 1. 오늘의 습관 조회 (GET /studies/{studyId}/habits)
export async function getTodayHabits(req, res) {
  const studyId = create(req.params.studyId, Id);
  const result = await habitService.getTodayHabits(studyId);
  res.json(result);
}

// 2. 습관 목록 저장 (PUT /studies/{studyId}/habits, 추가·이름 수정·삭제를 한 번에)
export async function saveHabits(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { habits } = create(req.body, SaveHabits);
  const result = await habitService.saveHabits(studyId, habits, req.studyAccessId);
  res.json(result);
}

// 3. 주간 습관 기록표 조회 (GET /studies/{studyId}/habit-records?weekStart=2026-11-30)
export async function getHabitRecords(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { weekStart } = create(req.query, HabitRecordQuery);
  const result = await habitService.getHabitRecords(studyId, weekStart);
  res.json(result);
}

// 4. 오늘 체크 (PUT /habits/{habitId}/check)
export async function checkHabit(req, res) {
  const habitId = create(req.params.habitId, Id);
  const result = await habitService.setTodayCheck(habitId, true, req.studyAccessId);
  res.json(result);
}

// 5. 오늘 체크 해제 (DELETE /habits/{habitId}/check)
export async function uncheckHabit(req, res) {
  const habitId = create(req.params.habitId, Id);
  const result = await habitService.setTodayCheck(habitId, false, req.studyAccessId);
  res.json(result);
}
