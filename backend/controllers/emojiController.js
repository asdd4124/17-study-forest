import { create } from "superstruct";
import * as emojiService from "../services/emojiService.js";
import { Id } from "../structs/common.js";
import { AddEmoji } from "../structs/emoji.js";

// 응원 이모지 요청·응답 처리

// 1. 이모지 추가 (POST /studies/{studyId}/emojis, 같은 이모지는 count + 1)
export async function addEmoji(req, res) {
  const studyId = create(req.params.studyId, Id);
  const { emoji } = create(req.body, AddEmoji);
  const result = await emojiService.addEmoji(studyId, emoji, req.ip);
  res.status(201).json(result);
}
