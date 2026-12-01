import * as emojiRepository from "../repositories/emojiRepository.js";
import { checkStudyExists } from "./studyService.js";

// 응원 이모지 비즈니스 로직

export async function addEmoji(studyId, emoji) {
  await checkStudyExists(studyId);
  return emojiRepository.increment(studyId, emoji);
}
