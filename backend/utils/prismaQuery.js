// 여러 repository에서 같이 쓰는 Prisma 조회 조건

// 검색어의 LIKE 특수문자(%, _, \)를 일반 글자로 취급 (예: "100%")
// - Prisma contains는 그대로 LIKE로 보내서, 바꾸지 않으면 "%"가 모든 글자와 일치
const escapeLike = (keyword) => keyword.replace(/[\\%_]/g, "\\$&");

// 여러 필드 중 하나라도 검색어를 포함하는 조건 (대소문자 구분 없음, 검색어가 없으면 전체)
export function containsKeyword(fields, keyword) {
  return keyword
    ? {
        OR: fields.map((field) => ({
          [field]: { contains: escapeLike(keyword), mode: "insensitive" },
        })),
      }
    : {};
}
