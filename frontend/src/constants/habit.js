// 습관 기록표 요일 (API dates 순서와 같게 월~일)
export const WEEK_DAYS = ["월", "화", "수", "목", "금", "토", "일"];

// 습관 기록표 스티커 (public/images/stickers · Figma 번호 01~18 순서)
// - 한 날 : 습관 순서대로 하나씩 (19번째 습관부터 다시 처음부터) · 안 한 날 : 빈 스티커
export const HABIT_STICKERS = [
  "light_green_100_01",
  "light_green_100_02",
  "light_green_100_03",
  "light_mint_100_04",
  "light_mint_200_05",
  "green_06",
  "blue_100_07",
  "blue_200_08",
  "blue_300_09",
  "purple_100_10",
  "purple_200_11",
  "purple_300_12",
  "yellow_100_13",
  "yellow_200_14",
  "yellow_300_15",
  "pink_100_16",
  "pink_200_17",
  "pink_300_18",
].map((name) => `/images/stickers/sticker_${name}.svg`);
export const EMPTY_STICKER = "/images/stickers/sticker_empty.svg";

// 습관 이름 최대 길이 · 한 스터디의 습관 최대 개수 (백엔드 SaveHabits 규칙과 같게)
export const HABIT_NAME_MAX_LENGTH = 30;
export const HABIT_MAX_COUNT = 20;
