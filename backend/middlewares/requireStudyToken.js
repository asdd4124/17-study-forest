import UnauthorizedError from "../exceptions/UnauthorizedError.js";
import { verifyStudyToken } from "../utils/studyToken.js";

// 입장 표가 있어야 하는 API 앞에 (습관 목록 저장 · 체크 · 체크 해제 · 집중 시작 · 완료)
// - 요청 헤더 "Authorization: Bearer 표" → 확인한 스터디 id를 req.studyAccessId에 담아 다음으로
// - 표가 없거나 서명이 틀리거나 만료 → 401 (화면은 비밀번호 창을 다시 띄우고 한 번 더 요청)
// - 표의 스터디와 요청한 스터디가 같은지는 service에서 확인 (습관 · 집중은 DB에서 스터디를 찾아야 알 수 있음)
export const STUDY_TOKEN_REQUIRED_MESSAGE = "비밀번호 확인이 필요합니다.";

function requireStudyToken(req, res, next) {
  const [scheme, token] = (req.get("authorization") ?? "").split(" ");
  const studyId = scheme === "Bearer" ? verifyStudyToken(token) : null;
  if (!studyId) {
    throw new UnauthorizedError(STUDY_TOKEN_REQUIRED_MESSAGE);
  }
  req.studyAccessId = studyId;
  next();
}

export default requireStudyToken;
