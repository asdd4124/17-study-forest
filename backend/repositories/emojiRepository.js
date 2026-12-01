import prisma from "../config/prisma.js";

// 응원 이모지 DB 저장

// 이모지 + 1 (처음 누른 이모지면 count 1로 추가)
// - upsert는 INSERT ... ON CONFLICT DO UPDATE 한 번으로 처리
//   → 여러 명이 동시에 눌러도 count가 덮어써지지 않고 모두 더해짐
export function increment(studyId, emoji) {
  return prisma.studyEmoji.upsert({
    where: { studyId_emoji: { studyId, emoji } },
    create: { studyId, emoji, count: 1 },
    update: { count: { increment: 1 } },
    select: { emoji: true, count: true },
  });
}
