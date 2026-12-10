import { array, object, optional, size, string, trimmed, type } from "superstruct";
import { DateString, Id } from "./common.js";

// 습관 요청 값 검사

const MAX_HABITS = 20; // 한 스터디의 습관 최대 개수

// 습관 이름 (DDL name VARCHAR(30)과 같은 기준)
const HabitName = size(trimmed(string()), 1, 30);

// 습관 목록 한 번에 저장 (수정 모달의 "수정 완료")
// - id가 있으면 이름 수정, 없으면 새로 추가, 목록에서 빠진 습관은 삭제
export const SaveHabits = object({
  habits: size(
    array(
      object({
        id: optional(Id),
        name: HabitName,
      }),
    ),
    0,
    MAX_HABITS,
  ),
});

// 주간 기록표 쿼리 (?weekStart=2026-11-30, 없으면 이번 주)
// - type : 정해진 키 외의 쿼리가 와도 400으로 막지 않음 (목록 쿼리와 같은 기준)
export const HabitRecordQuery = type({
  weekStart: optional(DateString),
});
