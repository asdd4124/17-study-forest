// 스터디 배경 (API background 값 · 백엔드 BACKGROUNDS와 같은 목록)
// - 색 4개 + 사진 4개, 화면에 칠하는 색·사진은 styles/backgrounds.css의 .background-{value}
export const BACKGROUNDS = [
  { value: "green", label: "초록색", isImage: false },
  { value: "cream", label: "노란색", isImage: false },
  { value: "mist", label: "하늘색", isImage: false },
  { value: "ink", label: "분홍색", isImage: false },
  { value: "leaf", label: "사진 1", isImage: true },
  { value: "dawn", label: "사진 2", isImage: true },
  { value: "grid", label: "사진 3", isImage: true },
  { value: "night", label: "사진 4", isImage: true },
];

// 사진 배경인지 (사진 위에서는 글자를 흰색으로)
export function isImageBackground(value) {
  return BACKGROUNDS.some((background) => background.value === value && background.isImage);
}
