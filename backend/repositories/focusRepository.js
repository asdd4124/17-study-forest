import prisma from "../config/prisma.js";

// 집중 기록 DB 조회·저장

const FOCUS_SELECT = {
  id: true,
  studyId: true,
  targetMinutes: true,
  points: true,
  startedAt: true,
  endedAt: true,
};

// 집중 시작 (시작 시각은 Prisma @default(now())가 API 서버 시간으로 입력 → 완료 확인과 같은 시계)
export function create(studyId, targetMinutes) {
  return prisma.focusSession.create({ data: { studyId, targetMinutes }, select: FOCUS_SELECT });
}

export function findById(id) {
  return prisma.focusSession.findUnique({ where: { id }, select: FOCUS_SELECT });
}

// 집중 완료 + 스터디 포인트 적립 (트랜잭션)
// - endedAt이 비어 있을 때만 완료 처리 → 완료 요청이 두 번 와도 포인트는 한 번만 적립
// - 이미 완료됐으면 null 반환
export function complete(id, studyId, points) {
  return prisma.$transaction(async (tx) => {
    const { count } = await tx.focusSession.updateMany({
      where: { id, endedAt: null },
      data: { endedAt: new Date(), points },
    });
    if (count === 0) {
      return null;
    }
    return tx.study.update({
      where: { id: studyId },
      data: { points: { increment: points } },
      select: { points: true },
    });
  });
}
