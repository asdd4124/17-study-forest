import prisma from "../config/prisma.js";
import { containsKeyword } from "../utils/prismaQuery.js";

// 스터디 DB 조회·저장 (Prisma 호출은 repository 파일에서만)

// 정렬 기준 (같은 값이면 id로 순서 고정 → "더보기"를 눌러도 중복·누락 없음)
const ORDER_BY = {
  recent: [{ createdAt: "desc" }, { id: "desc" }],
  oldest: [{ createdAt: "asc" }, { id: "asc" }],
  pointsDesc: [{ points: "desc" }, { id: "desc" }],
  pointsAsc: [{ points: "asc" }, { id: "asc" }],
};

// 이모지는 많이 받은 순 (같으면 먼저 받은 순)
const EMOJI_ORDER_BY = [{ count: "desc" }, { id: "asc" }];

// 응답에 담을 필드 (비밀번호 해시는 config/prisma.js의 omit으로 항상 제외)
const STUDY_SELECT = {
  id: true,
  nickname: true,
  name: true,
  intro: true,
  background: true,
  points: true,
  createdAt: true,
  updatedAt: true,
};

// 이름, 닉네임, 소개에 검색어 포함
const searchWhere = (keyword) => containsKeyword(["name", "nickname", "intro"], keyword);

// 목록 : 카드에 보여줄 상위 이모지 3개를 함께 조회
// - 스터디마다 이모지를 따로 조회하면 N+1 문제 → include로 한 번에 (Prisma가 IN 쿼리 1번으로 처리)
export function findList({ keyword, orderBy, skip, take }) {
  return prisma.study.findMany({
    where: searchWhere(keyword),
    orderBy: ORDER_BY[orderBy],
    skip,
    take,
    select: {
      ...STUDY_SELECT,
      emojis: { select: { emoji: true, count: true }, orderBy: EMOJI_ORDER_BY, take: 3 },
    },
  });
}

export function count(keyword) {
  return prisma.study.count({ where: searchWhere(keyword) });
}

// 상세 : 이모지 전체
export function findById(id) {
  return prisma.study.findUnique({
    where: { id },
    select: {
      ...STUDY_SELECT,
      emojis: { select: { emoji: true, count: true }, orderBy: EMOJI_ORDER_BY },
    },
  });
}

// 비밀번호 확인용 (해시만 조회)
export function findPasswordById(id) {
  return prisma.study.findUnique({ where: { id }, select: { password: true } });
}

export function create(data) {
  return prisma.study.create({ data, select: STUDY_SELECT });
}

export function update(id, data) {
  return prisma.study.update({ where: { id }, data, select: STUDY_SELECT });
}

export function remove(id) {
  return prisma.study.delete({ where: { id } });
}
