// 스터디 목록 정렬 기준 (API orderBy 값)
export const ORDER_BY = {
  RECENT: "recent",
  OLDEST: "oldest",
  POINTS_DESC: "pointsDesc",
  POINTS_ASC: "pointsAsc",
};

// 정렬 메뉴 (값 → 화면에 보이는 이름, 피그마 정렬 메뉴 순서)
export const SORT_OPTIONS = [
  { value: ORDER_BY.RECENT, label: "최근 순" },
  { value: ORDER_BY.OLDEST, label: "오래된 순" },
  { value: ORDER_BY.POINTS_DESC, label: "많은 포인트 순" },
  { value: ORDER_BY.POINTS_ASC, label: "적은 포인트 순" },
];

// 스터디 목록 한 번에 불러오는 개수 ("더보기"를 누를 때마다 6개씩)
export const STUDY_PAGE_SIZE = 6;

// 최근 조회한 스터디 최대 개수 (목록 페이지 상단)
export const RECENT_STUDY_MAX = 3;

// 스터디 입력값 길이 (백엔드 CreateStudy 규칙과 같게)
export const NICKNAME_MAX_LENGTH = 10;
export const NAME_MAX_LENGTH = 30;
export const INTRO_MAX_LENGTH = 200;
export const PASSWORD_MIN_LENGTH = 4;
export const PASSWORD_MAX_LENGTH = 30;
// 비밀번호 최대 바이트 (서버와 같은 규칙 : bcrypt가 읽는 UTF-8 72바이트 · 한글 1자 = 3바이트 → 한글만이면 24자)
export const PASSWORD_MAX_BYTES = 72;
