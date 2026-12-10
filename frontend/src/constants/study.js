// 스터디 목록 정렬 기준 (API orderBy 값)
export const ORDER_BY = {
  RECENT: "recent",
  OLDEST: "oldest",
};

// 정렬 메뉴 (값 → 화면에 보이는 이름)
export const SORT_OPTIONS = [
  { value: ORDER_BY.RECENT, label: "최근 순" },
  { value: ORDER_BY.OLDEST, label: "오래된 순" },
];

// 스터디 목록 한 번에 불러오는 개수 ("더보기"를 누를 때마다 6개씩)
export const STUDY_PAGE_SIZE = 6;
