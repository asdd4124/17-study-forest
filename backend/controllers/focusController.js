import { create } from "superstruct";
import * as focusService from "../services/focusService.js";
import { Id } from "../structs/common.js";
import { StartFocus } from "../structs/focus.js";

// 집중 요청·응답 처리
// - 시작 · 완료는 입장 표가 있어야 함 (req.studyAccessId : middlewares/requireStudyToken.js)

// 1. 집중 시작 (POST /studies/{studyId}/focus-sessions)
export async function startFocus(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { targetMinutes } = create(req.body, StartFocus);
  const session = await focusService.startFocus(studyId, targetMinutes, req.studyAccessId);
  res.status(201).json(session);
}

// 2. 집중 완료 + 포인트 적립 (PATCH /focus-sessions/{sessionId}/complete)
export async function completeFocus(req, res) {
  const sessionId = create(req.params.sessionId, Id);
  const result = await focusService.completeFocus(sessionId, req.studyAccessId);
  res.json(result);
}
