-- 진행 중 집중은 스터디마다 하나 (12/13 · 이미 만든 DB에 한 번 실행 : 로컬 · 배포 DB 공통)
-- - 서버는 집중을 시작할 때 같은 스터디의 진행 중 집중을 0점으로 끝내고 새로 만듦 (스터디 줄 잠금)
-- - 이 인덱스는 DB에서 한 번 더 막는 안전장치 (서버 코드는 인덱스가 없어도 같게 동작)
-- - 여러 번 실행해도 같은 결과 (IF NOT EXISTS) · 01 DDL에도 같은 인덱스가 있어 새로 만드는 DB는 실행하지 않아도 됨
-- - 실행 : node scripts/runSql.js sql/03_focus_one_active.sql (배포 DB는 끝에 --allow-remote, 실행 전 확인)

SET search_path TO public;

-- 1) 진행 중 집중이 여럿인 스터디는 가장 최근 것만 남기고 0점으로 끝냄 (인덱스를 만들 수 있도록)
UPDATE focus_sessions f
SET ended_at = now(), points = 0
WHERE f.ended_at IS NULL
  AND EXISTS (
    SELECT 1
    FROM focus_sessions newer
    WHERE newer.study_id = f.study_id
      AND newer.ended_at IS NULL
      AND newer.id > f.id
  );

-- 2) 진행 중(ended_at IS NULL) 집중은 스터디마다 한 줄만 (부분 UNIQUE 인덱스)
CREATE UNIQUE INDEX IF NOT EXISTS focus_sessions_study_id_active_key
  ON focus_sessions (study_id)
  WHERE ended_at IS NULL;
