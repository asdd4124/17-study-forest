import instance from "./instance";

// 3. 주간 습관 기록표 조회 (GET /studies/{studyId}/habit-records, 이번 주 월~일)
export async function getHabitRecords(studyId) {
  const response = await instance.get(`/studies/${studyId}/habit-records`);
  return response.data; // { weekStart, dates: [월~일], habits: [{ id, name, checkedDates }] }
}
