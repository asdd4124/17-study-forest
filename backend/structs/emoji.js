import { object, refine, string } from "superstruct";

// 응원 이모지 요청 값 검사
// - 이모지 1개만 허용 (피그마의 이모지 선택 창에서 고른 이모지 하나)
// - 피부색·성별 조합, 국기처럼 여러 글자로 된 이모지도 1개로 인정
// - 글자, 이모지 여러 개를 붙인 값("🔥🔥"), 빈 값은 400
// - RGI_Emoji : 유니코드 표준 이모지 목록 (v 플래그 정규식)
const SINGLE_EMOJI = /^\p{RGI_Emoji}$/v;

export const AddEmoji = object({
  emoji: refine(string(), "Emoji", (value) => SINGLE_EMOJI.test(value)),
});
