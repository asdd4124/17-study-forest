import instance from "./instance";

// 1. 집중 시작 (POST /studies/{studyId}/focus-sessions, 시작 시각은 서버 시간, 입장 표)
export async function startFocus(studyId, targetMinutes) {
  const response = await instance.post(
    `/studies/${studyId}/focus-sessions`,
    { targetMinutes },
    { studyId },
  );
  return response.data; // 시작한 집중 { id, studyId, targetMinutes, points, startedAt, endedAt }
}

// 2. 집중 완료 + 포인트 지급 (PATCH /focus-sessions/{sessionId}/complete, 목표 시간이 지난 뒤에만, 입장 표)
export async function completeFocus(studyId, sessionId) {
  const response = await instance.patch(`/focus-sessions/${sessionId}/complete`, undefined, {
    studyId,
  });
  return response.data; // 이번에 받은 포인트 · 스터디 전체 포인트 { points, totalPoints }
}
