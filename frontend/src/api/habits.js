import instance from "./instance";

// 1. 오늘의 습관 조회 (GET /studies/{studyId}/habits, "오늘"은 서버가 한국 날짜로 계산)
export async function getTodayHabits(studyId) {
  const response = await instance.get(`/studies/${studyId}/habits`);
  return response.data; // { today, habits: [{ id, name, isChecked }] }
}

// 2. 습관 목록 저장 (PUT /studies/{studyId}/habits, 추가 · 이름 수정 · 삭제를 한 번에, 입장 표)
// - habits : [{ id, name }] (id가 없으면 새 습관, 목록에서 빠진 습관은 삭제)
export async function saveHabits(studyId, habits) {
  const response = await instance.put(`/studies/${studyId}/habits`, { habits }, { studyId });
  return response.data; // 저장 후 오늘의 습관 { today, habits }
}

// 3. 주간 습관 기록표 조회 (GET /studies/{studyId}/habit-records, 이번 주 월~일)
export async function getHabitRecords(studyId) {
  const response = await instance.get(`/studies/${studyId}/habit-records`);
  return response.data; // { weekStart, dates: [월~일], habits: [{ id, name, checkedDates }] }
}

// 4. 오늘 체크 (PUT /habits/{habitId}/check, 입장 표)
export async function checkHabit(studyId, habitId) {
  const response = await instance.put(`/habits/${habitId}/check`, undefined, { studyId });
  return response.data; // { id, isChecked: true }
}

// 5. 오늘 체크 해제 (DELETE /habits/{habitId}/check, 입장 표)
export async function uncheckHabit(studyId, habitId) {
  const response = await instance.delete(`/habits/${habitId}/check`, { studyId });
  return response.data; // { id, isChecked: false }
}
