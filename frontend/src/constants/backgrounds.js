// 스터디 배경 (API background 값 · 백엔드 BACKGROUNDS와 같은 목록)
// - 색 4개 + 사진 4개, 화면에 칠하는 색·사진은 styles/backgrounds.css의 .background-{value}
export const BACKGROUNDS = [
  { value: "green", label: "초록색", isImage: false },
  { value: "yellow", label: "노란색", isImage: false },
  { value: "blue", label: "하늘색", isImage: false },
  { value: "pink", label: "분홍색", isImage: false },
  { value: "desk", label: "사진 1", isImage: true }, // 책상 위 태블릿
  { value: "laptop", label: "사진 2", isImage: true }, // 노트북 + 화분
  { value: "tile", label: "사진 3", isImage: true }, // 타일 무늬
  { value: "plant", label: "사진 4", isImage: true }, // 몬스테라 잎
];

// 사진 배경인지 (사진 위에서는 글자를 흰색으로)
export function isImageBackground(value) {
  return BACKGROUNDS.some((background) => background.value === value && background.isImage);
}
