import {
  assign,
  defaulted,
  enums,
  object,
  omit,
  partial,
  refine,
  size,
  string,
  trimmed,
  type,
} from "superstruct";
import { IntegerString, PasswordBody, PasswordString } from "./common.js";

// 스터디 요청 값 검사 (길이는 DDL, 프론트 유효성 검사와 같은 기준)

// 배경 키 (프론트 constants/backgrounds.js와 같은 목록)
export const BACKGROUNDS = ["green", "yellow", "blue", "pink", "desk", "laptop", "tile", "plant"];

// 목록 정렬 (최근순, 오래된순, 많은 포인트순, 적은 포인트순)
export const STUDY_ORDER_BY = ["recent", "oldest", "pointsDesc", "pointsAsc"];

const MAX_PAGE_SIZE = 30; // 한 번에 너무 많이 조회하지 않도록 제한
// page 상한 : 너무 큰 값은 DB에서 OFFSET((page - 1) × pageSize)이 32비트로 감겨 1페이지가 다시 나옴 (12/11 리뷰)
// → 30 × 10000 = 30만 건까지면 충분하고 감기지 않음
const MAX_PAGE = 10000;

// 목록 쿼리 (?page=1&pageSize=6&orderBy=recent&keyword=검색어)
// - type : 정해진 키 외의 쿼리가 와도 400으로 막지 않음
export const StudyListQuery = type({
  page: defaulted(size(IntegerString, 1, MAX_PAGE), 1),
  pageSize: defaulted(size(IntegerString, 1, MAX_PAGE_SIZE), 6),
  orderBy: defaulted(enums(STUDY_ORDER_BY), "recent"),
  keyword: defaulted(trimmed(string()), ""),
});

// 스터디 생성 (앞뒤 공백은 지우고 검사 → 공백만 있는 값은 400)
// - 비밀번호는 공백도 그대로 (사용자가 입력한 그대로 해시), 4~30자 + 72바이트까지
export const CreateStudy = object({
  nickname: size(trimmed(string()), 1, 10),
  name: size(trimmed(string()), 1, 30),
  intro: size(trimmed(string()), 1, 200),
  background: enums(BACKGROUNDS),
  password: size(PasswordString, 4, 30),
});

// 스터디 수정 (비밀번호 확인 + 보낸 필드만 같은 규칙으로)
// - 바꿀 필드가 하나도 없으면(비밀번호만) 400 : 아무것도 바꾸지 않는 요청이 성공으로 끝나지 않게
export const PatchStudy = refine(
  assign(PasswordBody, partial(omit(CreateStudy, ["password"]))),
  "StudyChanges",
  (value) => Object.keys(value).some((key) => key !== "password"),
);
