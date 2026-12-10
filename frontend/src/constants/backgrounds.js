// 스터디 배경 (API background 값 · 백엔드 BACKGROUNDS와 같은 목록)
// - 색 4개 : styles/backgrounds.css의 .background-{value}로 칠하기 (사진은 밑색만)
// - 사진 4개 : image (public/images/backgrounds, 가로 800px로 줄인 사진)
export const BACKGROUNDS = [
  { value: "green", label: "초록색" },
  { value: "yellow", label: "노란색" },
  { value: "blue", label: "하늘색" },
  { value: "pink", label: "분홍색" },
  { value: "desk", label: "사진 1", image: "/images/backgrounds/bg_desk.jpg" }, // 책상 위 태블릿
  { value: "laptop", label: "사진 2", image: "/images/backgrounds/bg_laptop.jpg" }, // 창가 노트북
  { value: "tile", label: "사진 3", image: "/images/backgrounds/bg_tile.jpg" }, // 타일 무늬
  { value: "plant", label: "사진 4", image: "/images/backgrounds/bg_plant.jpg" }, // 몬스테라 잎
];

// 사진 배경이면 사진 주소 (색 배경이면 undefined → 사진 위에서는 글자를 흰색으로)
export function getBackgroundImage(value) {
  return BACKGROUNDS.find((background) => background.value === value)?.image;
}
