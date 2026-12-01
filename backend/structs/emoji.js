import { object, pattern, size, string } from "superstruct";

// 응원 이모지 요청 값 검사
// - 이모지 글자만 허용 (피부색·성별 조합 이모지까지 : ZWJ, 변형 선택자 포함)
// - 이모지가 하나 이상 있어야 함 (숫자, # 같은 이모지 구성 글자만 있는 값은 400)
export const AddEmoji = object({
  emoji: size(
    pattern(
      string(),
      /^(?=.*\p{Extended_Pictographic})(?:\p{Extended_Pictographic}|\p{Emoji_Component}|‍|️)+$/u,
    ),
    1,
    20,
  ),
});
