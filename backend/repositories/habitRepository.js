import prisma from "../config/prisma.js";

// 습관 DB 조회·저장

const HABIT_SELECT = { id: true, name: true };

// 오늘의 습관 : 삭제하지 않은 습관 + 오늘 체크 기록
export function findActiveWithChecks(studyId, checkDate) {
  return prisma.habit.findMany({
    where: { studyId, deletedAt: null },
    orderBy: { id: "asc" },
    select: {
      ...HABIT_SELECT,
      checks: { where: { checkDate }, select: { id: true } },
    },
  });
}

// 주간 기록표 : 그 주에 존재했던 습관 + 그 주의 체크 기록 (날짜순)
// - 주가 끝난 뒤에 만든 습관, 주가 시작되기 전에 삭제한 습관은 제외
// - 그 주에 삭제한 습관은 그 주에 체크한 날이 있을 때만 (기록은 남기고, 체크 없이 지운 습관은 빈 줄로 남지 않게)
// - 체크 날짜는 orderBy가 없으면 DB에 저장된 순서대로 와서 습관마다 순서가 달라짐 → 날짜순 고정
export function findForWeek(studyId, { weekStartAt, weekEndAt, firstDate, lastDate }) {
  const weekChecks = { checkDate: { gte: firstDate, lte: lastDate } };
  return prisma.habit.findMany({
    where: {
      studyId,
      createdAt: { lt: weekEndAt },
      OR: [{ deletedAt: null }, { deletedAt: { gte: weekStartAt }, checks: { some: weekChecks } }],
    },
    orderBy: { id: "asc" },
    select: {
      ...HABIT_SELECT,
      checks: {
        where: weekChecks,
        orderBy: { checkDate: "asc" },
        select: { checkDate: true },
      },
    },
  });
}

// 삭제하지 않은 습관 하나 (체크·체크 해제 전 확인 : 있는지 + 어느 스터디의 습관인지)
export function findActiveById(id) {
  return prisma.habit.findFirst({
    where: { id, deletedAt: null },
    select: { ...HABIT_SELECT, studyId: true },
  });
}

// 습관 목록 한 번에 저장 (트랜잭션 : 중간에 하나라도 실패하면 전부 취소)
// 1. 목록에서 빠진 습관 → 소프트 삭제 (지난 기록표에는 남김)
// 2. id가 있는 습관 → 이름 수정 (다른 스터디의 습관 id는 where에서 걸러져 수정되지 않음)
// 3. id가 없는 습관 → 새로 추가
// - 같은 스터디의 저장은 한 번에 하나씩 (스터디 줄 잠금 : 동시에 두 번 저장하면 20개를 넘을 수 있었음)
export function saveAll(studyId, habits) {
  const keepIds = habits.filter((habit) => habit.id).map((habit) => habit.id);
  const newHabits = habits.filter((habit) => !habit.id);

  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT 1 FROM studies WHERE id = ${studyId} FOR NO KEY UPDATE`;
    await tx.habit.updateMany({
      where: { studyId, deletedAt: null, id: { notIn: keepIds } },
      data: { deletedAt: new Date() },
    });
    for (const habit of habits.filter((item) => item.id)) {
      await tx.habit.updateMany({
        where: { id: habit.id, studyId, deletedAt: null },
        data: { name: habit.name },
      });
    }
    await tx.habit.createMany({
      data: newHabits.map((habit) => ({ studyId, name: habit.name })),
    });
  });
}

// 체크 : 이미 체크했으면 아무것도 하지 않음 (ON CONFLICT DO NOTHING)
// - 버튼 연타·동시 요청에도 하루 한 줄만 저장 (UNIQUE habit_id, check_date)
export function addCheck(habitId, checkDate) {
  return prisma.habitCheck.createMany({
    data: [{ habitId, checkDate }],
    skipDuplicates: true,
  });
}

// 체크 해제 : 없으면 0개 삭제 (에러 없이 같은 결과)
export function removeCheck(habitId, checkDate) {
  return prisma.habitCheck.deleteMany({ where: { habitId, checkDate } });
}
