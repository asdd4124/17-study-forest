import EmojiPicker, { Categories } from "emoji-picker-react";

// 한국어 이모지 이름(검색 · 분류)은 파일을 따로 받기 (선택 창 파일과 합치면 한 파일이 500 kB를 넘음)
const { default: ko } = await import("emoji-picker-react/data/emojis-ko");

// 이모지 선택 창 글자를 한국어로 (검색 칸 · 결과 안내 · 피부색 · 불러오기)
const LABELS = {
  searchPlaceholder: "이모지 검색",
  searchLabel: "이모지 검색",
  searchClear: "검색어 지우기",
  searchResultsNone: "찾는 이모지가 없어요",
  searchResultsOne: "이모지 1개를 찾았어요.",
  searchResultsMany: "이모지 %n개를 찾았어요.",
  categoryNavigation: "이모지 분류",
  reactions: "자주 쓰는 반응",
  expandReactions: "모두 보기",
  loading: "불러오는 중...",
  loadingError: "이모지를 불러오지 못했어요.",
  retryLoading: "다시 불러오기",
  skinToneNeutral: "기본 피부색",
  skinToneLight: "밝은 피부색",
  skinToneMediumLight: "조금 밝은 피부색",
  skinToneMedium: "중간 피부색",
  skinToneMediumDark: "조금 어두운 피부색",
  skinToneDark: "어두운 피부색",
};

// 분류 이름 (순서는 기본과 같게)
const CATEGORIES = [
  { category: Categories.SUGGESTED, name: "자주 쓴 이모지" },
  { category: Categories.SMILEYS_PEOPLE, name: "표정 · 사람" },
  { category: Categories.ANIMALS_NATURE, name: "동물 · 자연" },
  { category: Categories.FOOD_DRINK, name: "음식 · 음료" },
  { category: Categories.TRAVEL_PLACES, name: "여행 · 장소" },
  { category: Categories.ACTIVITIES, name: "활동" },
  { category: Categories.OBJECTS, name: "사물" },
  { category: Categories.SYMBOLS, name: "기호" },
  { category: Categories.FLAGS, name: "깃발" },
];

// 아래 미리보기 줄("What's your mood?")은 숨김 : 고르면 바로 보내서 미리 볼 일이 없음
const PREVIEW_CONFIG = { showPreview: false };

// 이모지 선택 창 (한국어 : 검색은 한국어 이모지 이름으로 · 분류 이름 · 안내 문구)
function EmojiPickerKo(props) {
  return (
    <EmojiPicker
      emojiData={ko}
      labels={LABELS}
      categories={CATEGORIES}
      previewConfig={PREVIEW_CONFIG}
      {...props}
    />
  );
}

export default EmojiPickerKo;
