-- 시드 스터디 습관 기록표 채우기 : 시드를 넣은 다음 날부터 오늘(한국 날짜)까지 (12/13)
-- - 왜 : 시드(02 DML)는 넣은 날 기준 지난 4주만 체크가 있어서, 다음 주 월요일부터 시드 스터디 기록표가 비어 보임
-- - 대상 : 시드 스터디(id 1~48)에서 시드를 넣을 때 만든 습관 중 삭제하지 않은 습관만
--   (사용자가 만든 스터디 · 나중에 추가한 습관 · 삭제한 습관 · 이미 있는 체크는 그대로)
-- - 체크 모양 : 시드와 같은 약 60% (습관 id와 날짜로 정해지는 고정 무늬 → 언제 실행해도 같은 날은 같은 모양)
-- - 여러 번 실행해도 안전 : 같은 (습관, 날짜)는 한 번만 (UNIQUE + ON CONFLICT DO NOTHING)
-- - 실행 : npm run db:fill (배포 DB는 끝에 -- --allow-remote, 실행 전 확인)

SET search_path TO public;

WITH seed AS (
  -- 시드를 넣은 시각 : 02 DML은 스터디 i를 (넣은 시각 - (48 - i)일 - (i % 12)시간)에 만듦 → 거꾸로 계산
  -- (시드 스터디가 일부 삭제되어도 남은 스터디로 같은 시각이 나옴)
  SELECT max(created_at + make_interval(days => 48 - id, hours => id % 12)) AS seeded_at
  FROM studies
  WHERE id <= 48
),
days AS (
  SELECT d::date AS check_date
  FROM seed
  CROSS JOIN generate_series(
    (seed.seeded_at AT TIME ZONE 'Asia/Seoul')::date + 1,
    (now() AT TIME ZONE 'Asia/Seoul')::date,
    interval '1 day'
  ) AS d
)
INSERT INTO habit_checks (habit_id, check_date, created_at)
SELECT
  h.id,
  days.check_date,
  LEAST((days.check_date + time '09:00') AT TIME ZONE 'Asia/Seoul', now())
FROM habits h
CROSS JOIN seed
CROSS JOIN days
WHERE h.study_id <= 48
  AND h.deleted_at IS NULL
  AND h.created_at <= seed.seeded_at
  AND (h.id * 31 + (days.check_date - DATE '2026-01-01') * 7) % 10 < 6
ON CONFLICT (habit_id, check_date) DO NOTHING;
