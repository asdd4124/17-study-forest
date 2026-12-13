import NotFoundError from "../exceptions/NotFoundError.js";
import * as habitRepository from "../repositories/habitRepository.js";
import {
  addDays,
  fromDbDate,
  getKstToday,
  getWeekStart,
  toDbDate,
  toKstStartOfDay,
} from "../utils/date.js";
import { checkStudyAccess, checkStudyExists } from "./studyService.js";

// 습관 비즈니스 로직 (한국 날짜 계산, 주간 기록표 만들기)
// - "오늘"은 항상 서버가 한국 날짜로 계산 (브라우저 시간·시간대를 믿지 않음)

const HABIT_NOT_FOUND_MESSAGE = "습관을 찾을 수 없습니다.";
const DAYS_IN_WEEK = 7;

// 오늘의 습관 : { today, habits: [{ id, name, isChecked }] }
export async function getTodayHabits(studyId) {
  await checkStudyExists(studyId);
  const today = getKstToday();
  const habits = await habitRepository.findActiveWithChecks(studyId, toDbDate(today));
  return {
    today,
    habits: habits.map(({ checks, ...habit }) => ({ ...habit, isChecked: checks.length > 0 })),
  };
}

// 주간 기록표 : { weekStart, dates: [월~일], habits: [{ id, name, checkedDates }] }
// - weekStart가 없으면 이번 주, 월요일이 아닌 날짜를 보내도 그 주의 월요일로 맞춤
export async function getHabitRecords(studyId, weekStartQuery) {
  await checkStudyExists(studyId);
  const weekStart = getWeekStart(weekStartQuery ?? getKstToday());
  const dates = Array.from({ length: DAYS_IN_WEEK }, (_, index) => addDays(weekStart, index));
  const nextWeekStart = addDays(weekStart, DAYS_IN_WEEK);

  const habits = await habitRepository.findForWeek(studyId, {
    weekStartAt: toKstStartOfDay(weekStart),
    weekEndAt: toKstStartOfDay(nextWeekStart),
    firstDate: toDbDate(dates[0]),
    lastDate: toDbDate(dates[DAYS_IN_WEEK - 1]),
  });

  return {
    weekStart,
    dates,
    habits: habits.map(({ checks, ...habit }) => ({
      ...habit,
      checkedDates: checks.map((check) => fromDbDate(check.checkDate)),
    })),
  };
}

// 습관 목록 저장 후 오늘의 습관 다시 반환
// - 이미 삭제됐거나 다른 스터디의 습관 id를 보내면 404 (수정 내용이 조용히 사라지지 않도록)
// - accessStudyId : 입장 표의 스터디 (다른 스터디면 403)
export async function saveHabits(studyId, habits, accessStudyId) {
  const { habits: currentHabits } = await getTodayHabits(studyId);
  checkStudyAccess(studyId, accessStudyId);
  const currentIds = new Set(currentHabits.map((habit) => habit.id));
  const hasUnknownId = habits.some((habit) => habit.id && !currentIds.has(habit.id));
  if (hasUnknownId) {
    throw new NotFoundError(HABIT_NOT_FOUND_MESSAGE);
  }

  await habitRepository.saveAll(studyId, habits);
  return getTodayHabits(studyId);
}

// 오늘 체크 / 체크 해제 → { id, isChecked }
// - accessStudyId : 입장 표의 스터디 (습관이 다른 스터디 것이면 403)
export async function setTodayCheck(habitId, isChecked, accessStudyId) {
  const habit = await habitRepository.findActiveById(habitId);
  if (!habit) {
    throw new NotFoundError(HABIT_NOT_FOUND_MESSAGE);
  }
  checkStudyAccess(habit.studyId, accessStudyId);

  const today = toDbDate(getKstToday());
  await (isChecked
    ? habitRepository.addCheck(habitId, today)
    : habitRepository.removeCheck(habitId, today));
  return { id: habitId, isChecked };
}
