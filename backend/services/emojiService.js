import TooManyRequestsError from "../exceptions/TooManyRequestsError.js";
import * as emojiRepository from "../repositories/emojiRepository.js";
import { clientKey, createRateLimit } from "../utils/rateLimit.js";
import { checkStudyExists } from "./studyService.js";

// 응원 이모지 비즈니스 로직
// - 응원은 비밀번호 없이 누구나 (가이드) → 대신 같은 주소에서 한 스터디에 1분 60번까지
// - 12/13 : 스크립트로 1초에 수백 번 보내 개수를 부풀릴 수 있었음
//   (화면에서는 고를 때마다 선택 창이 닫혀서 사람이 1분에 60번을 넘기기 어려움)
const MAX_CHEERS = 60;
const CHEER_WINDOW_MS = 60 * 1000;
const TOO_MANY_CHEERS_MESSAGE = "응원 이모지를 너무 많이 보냈습니다. 1분 뒤에 다시 시도해 주세요.";

const cheers = createRateLimit({ max: MAX_CHEERS, windowMs: CHEER_WINDOW_MS });

// ip : 요청한 사람의 접속 주소 (횟수 제한)
export async function addEmoji(studyId, emoji, ip) {
  await checkStudyExists(studyId);
  if (!cheers.take(clientKey(ip, studyId))) {
    throw new TooManyRequestsError(TOO_MANY_CHEERS_MESSAGE);
  }
  return emojiRepository.increment(studyId, emoji);
}
