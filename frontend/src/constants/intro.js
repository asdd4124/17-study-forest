import { HABIT_STICKERS } from "./habit";

// 소개 페이지 (/intro) 예시 데이터
// - 실제 화면 부품(스터디 카드 · 이모지 칩 · 포인트 배지 · 기록표 스티커)에 넣어 보여 주는 장식용 (서버에서 불러오지 않음)
// - 스터디 · 습관 이름은 Figma 예시를 바탕으로

const DAY_MS = 24 * 60 * 60 * 1000;

// n일 전 시각 (스터디 카드에는 "n + 1일째 진행 중")
function getDaysAgo(days) {
  return new Date(Date.now() - days * DAY_MS).toISOString();
}

// 기록표 습관 목록 : [이름, 월 ~ 일 (한 날은 1)] → { name, sticker, days }
// - 스티커는 실제 기록표처럼 습관 순서대로 (1번 습관 → 1번 스티커 …)
function toHabits(rows) {
  return rows.map(([name, days], index) => ({
    name,
    sticker: HABIT_STICKERS[index % HABIT_STICKERS.length],
    days: days.map(Boolean),
  }));
}

// 첫 화면 스터디 화면 (응원 이모지 · 스터디 이름 · 포인트)
export const INTRO_HERO_STUDY = {
  nickname: "연우",
  name: "개발공장",
  points: 310,
  emojis: [
    { emoji: "🔥", count: 26 },
    { emoji: "👍🏻", count: 14 },
    { emoji: "🤍", count: 9 },
  ],
};

// 첫 화면 기록표 (습관 5개)
export const INTRO_HERO_HABITS = toHabits([
  ["미라클모닝 6시 기상", [1, 1, 1, 1, 1, 0, 1]],
  ["아침 챙겨 먹기", [1, 0, 1, 1, 1, 1, 0]],
  ["물 2L 마시기", [1, 1, 0, 1, 1, 1, 1]],
  ["스트레칭", [0, 1, 1, 1, 0, 1, 1]],
  ["영어 단어 30개", [1, 1, 1, 0, 1, 1, 0]],
]);

// 습관 띠에 흐르는 습관 이름 (스티커는 습관 순서대로)
export const INTRO_MARQUEE_HABITS = [
  "미라클모닝 6시 기상",
  "아침 챙겨 먹기",
  "물 2L 마시기",
  "스트레칭",
  "영양제 챙겨 먹기",
  "사이드 프로젝트",
  "알고리즘 한 문제",
  "영어 단어 30개",
  "독서 30분",
  "일기 쓰기",
].map((name, index) => ({ name, sticker: HABIT_STICKERS[index] }));

// 세 걸음 · 오늘의 습관 칩
export const INTRO_STEP_HABITS = ["미라클모닝 6시 기상", "물 2L 마시기", "스트레칭"];

// 기록표 섹션 (Figma 습관 6개)
export const INTRO_RECORD_HABITS = toHabits([
  ["미라클모닝 6시 기상", [1, 1, 1, 1, 1, 1, 0]],
  ["아침 챙겨 먹기", [1, 0, 1, 1, 1, 1, 1]],
  ["물 2L 마시기", [1, 1, 1, 0, 1, 1, 1]],
  ["스트레칭", [0, 1, 1, 1, 1, 0, 1]],
  ["영양제 챙겨 먹기", [1, 1, 0, 1, 1, 1, 1]],
  ["사이드 프로젝트", [1, 1, 1, 1, 0, 1, 1]],
]);

// 응원 섹션 스터디 카드 (왼쪽 · 가운데 · 오른쪽)
export const INTRO_CHEER_STUDIES = [
  {
    id: "intro-cheer-1",
    nickname: "K.K.",
    name: "기타공부방",
    intro: "하루 30분씩, 코드 하나씩 손에 익혀요.",
    background: "pink",
    points: 85,
    createdAt: getDaysAgo(16),
    emojis: [
      { emoji: "🔥", count: 21 },
      { emoji: "💝", count: 9 },
      { emoji: "😆", count: 4 },
    ],
  },
  {
    id: "intro-cheer-2",
    nickname: "이유디",
    name: "UX 스터디",
    intro: "느려도 꾸준하게, 오늘도 화이팅 :)",
    background: "blue",
    points: 50,
    createdAt: getDaysAgo(9),
    emojis: [
      { emoji: "👀", count: 12 },
      { emoji: "👍🏻", count: 11 },
      { emoji: "🤩", count: 9 },
    ],
  },
  {
    id: "intro-cheer-3",
    nickname: "하루",
    name: "영어 단어방",
    intro: "매일 단어 30개, 오늘도 같이 외워요!",
    background: "yellow",
    points: 128,
    createdAt: getDaysAgo(33),
    emojis: [
      { emoji: "🎉", count: 15 },
      { emoji: "🥞", count: 8 },
      { emoji: "😃", count: 5 },
    ],
  },
];
