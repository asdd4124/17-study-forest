import BadRequestError from "../exceptions/BadRequestError.js";
import ConflictError from "../exceptions/ConflictError.js";
import NotFoundError from "../exceptions/NotFoundError.js";
import * as focusRepository from "../repositories/focusRepository.js";
import { calculateFocusPoints } from "../utils/points.js";
import { checkStudyExists } from "./studyService.js";

// 집중 비즈니스 로직 (포인트는 서버가 계산)
// - 브라우저가 "포인트 9점" 같은 값을 보내면 개발자 도구로 쉽게 조작 가능
//   → 시작 시각을 서버에 저장하고, 완료할 때 서버 시간으로 경과 시간을 다시 계산

const FOCUS_NOT_FOUND_MESSAGE = "집중 기록을 찾을 수 없습니다.";
const ALLOWED_EARLY_MS = 3 * 1000; // 네트워크 지연을 고려해 3초까지는 일찍 끝나도 인정

export async function startFocus(studyId, targetMinutes) {
  await checkStudyExists(studyId);
  return focusRepository.create(studyId, targetMinutes);
}

// 완료 → { points: 이번에 받은 포인트, totalPoints: 스터디 전체 포인트 }
// - 일시정지한 시간도 경과 시간에 포함되므로 목표 시간보다 짧을 수는 없음
export async function completeFocus(sessionId) {
  const session = await focusRepository.findById(sessionId);
  if (!session) {
    throw new NotFoundError(FOCUS_NOT_FOUND_MESSAGE);
  }
  if (session.endedAt) {
    throw new ConflictError("이미 완료한 집중입니다.");
  }

  const elapsedMs = Date.now() - session.startedAt.getTime();
  const targetMs = session.targetMinutes * 60 * 1000;
  if (elapsedMs < targetMs - ALLOWED_EARLY_MS) {
    throw new BadRequestError("아직 집중 시간이 끝나지 않았습니다.");
  }

  const points = calculateFocusPoints(session.targetMinutes);
  const study = await focusRepository.complete(sessionId, session.studyId, points);
  if (!study) {
    throw new ConflictError("이미 완료한 집중입니다."); // 동시에 들어온 완료 요청 중 늦은 쪽
  }
  return { points, totalPoints: study.points };
}
