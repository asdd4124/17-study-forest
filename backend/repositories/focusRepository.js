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
// - 진행 중 집중은 스터디마다 하나 : 같은 스터디의 진행 중 집중은 0점으로 끝내고 새로 만듦
//   (12/13 : 같은 스터디에 집중을 몇 개든 동시에 시작 · 완료할 수 있었음 → 1분 집중 5개 = 15P)
// - 스터디 줄 잠금 : 동시에 시작해도 한 번에 하나씩 → 진행 중은 항상 하나 (DB에도 부분 UNIQUE 인덱스 : sql/03)
export function start(studyId, targetMinutes) {
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT 1 FROM studies WHERE id = ${studyId} FOR NO KEY UPDATE`;
    await tx.focusSession.updateMany({
      where: { studyId, endedAt: null },
      data: { endedAt: new Date(), points: 0 },
    });
    return tx.focusSession.create({ data: { studyId, targetMinutes }, select: FOCUS_SELECT });
  });
}

export function findById(id) {
  return prisma.focusSession.findUnique({ where: { id }, select: FOCUS_SELECT });
}

// 집중 완료 + 스터디 포인트 적립 (트랜잭션)
// - endedAt이 비어 있을 때만 완료 처리 → 완료 요청이 두 번 와도 포인트는 한 번만 적립
// - 이미 끝났으면 null 반환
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
