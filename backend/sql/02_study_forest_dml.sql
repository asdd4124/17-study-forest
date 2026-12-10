-- 공부의 숲 예시 데이터 (DML)
-- - 목록 "더보기"(6개씩)·검색·정렬을 확인할 수 있도록 스터디 48개
-- - 날짜는 실행한 날 기준으로 만듦 → 언제 실행해도 이번 주 기록표에 체크가 보임
-- - 모든 스터디의 비밀번호 : study1234 (pgcrypto bcrypt 해시, 서버의 bcrypt.compare로 확인 가능)
-- - 실행 : 01 DDL 실행 후 (npm run db:init)

SET search_path TO public;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. 스터디 48개 (최근 48일 동안 하나씩 만들어진 것처럼 created_at을 나눔)
WITH
  pw AS (SELECT crypt('study1234', gen_salt('bf', 10)) AS hash),
  nicknames AS (
    SELECT ARRAY[
      '숲지기', '새싹이', '도토리', '이끼', '다람쥐', '솔방울', '나무늘보', '반딧불',
      '아침형', '올빼미', '코딩곰', '책벌레', '토끼발', '달팽이', '꾸준이', '집중러'
    ] AS list
  ),
  topics AS (
    SELECT ARRAY[
      '자바스크립트 기초 완주', '리액트 딥다이브', '알고리즘 하루 한 문제', 'SQL 첫걸음',
      '토익 900 도전', '정보처리기사 실기', '영어 원서 읽기', '매일 블로그 쓰기',
      '타입스크립트 입문', 'CS 면접 스터디', '디자인 시스템 공부', '노드 백엔드 실습',
      '데이터 분석 입문', '일본어 JLPT N2', '아침 독서 모임', '포트폴리오 완성반',
      '깃허브 잔디 심기', '모각코 (모여서 각자 코딩)', '자료구조 정리', 'UX 라이팅 연습',
      '프리즈마 ORM 탐구', '테일윈드 클론코딩', '경제 신문 읽기', '공모전 준비반'
    ] AS list
  ),
  intros AS (
    SELECT ARRAY[
      '매일 조금씩, 그래도 멈추지 않기로 해요.',
      '작은 습관이 숲이 될 때까지 같이 가요.',
      '오늘 할 일은 오늘 끝내는 사람들의 모임입니다.',
      '하루 25분 집중부터 시작합니다.',
      '기록이 쌓이면 실력이 됩니다.',
      '혼자 하면 작심삼일, 같이 하면 100일.'
    ] AS list
  ),
  backgrounds AS (
    SELECT ARRAY['green', 'yellow', 'blue', 'pink', 'desk', 'laptop', 'tile', 'plant'] AS list
  )
INSERT INTO studies (nickname, name, intro, background, password, created_at, updated_at)
SELECT
  nicknames.list[(i - 1) % 16 + 1],
  topics.list[(i - 1) % 24 + 1] || CASE WHEN i > 24 THEN ' 2기' ELSE '' END,
  intros.list[(i - 1) % 6 + 1],
  backgrounds.list[(i - 1) % 8 + 1],
  pw.hash,
  now() - make_interval(days => 48 - i, hours => i % 12),
  now() - make_interval(days => 48 - i, hours => i % 12)
FROM generate_series(1, 48) AS i, pw, nicknames, topics, intros, backgrounds;

-- 2. 습관 (스터디마다 3~6개, 스터디를 만든 날 함께 등록)
WITH habit_names AS (
  SELECT ARRAY[
    '미라클모닝 6시 기상', '아침 챙겨 먹기', '강의 1개 듣기', '알고리즘 1문제',
    '물 2L 마시기', '스트레칭 10분', '영단어 30개', '커밋 1개 이상',
    '독서 20쪽', 'TIL 작성', '산책 30분', '복습 노트 정리',
    '휴대폰 1시간 끄기', '플래너 쓰기', '모의고사 1회', '일기 쓰기'
  ] AS list
)
INSERT INTO habits (study_id, name, created_at, updated_at)
SELECT
  s.id,
  habit_names.list[(s.id * 3 + n) % 16 + 1],
  s.created_at,
  s.created_at
FROM studies s
CROSS JOIN habit_names
CROSS JOIN LATERAL generate_series(1, 3 + s.id % 4) AS n;

-- 3. 습관 체크 (최근 4주, 습관을 만든 날 이후만, 약 60% 체크)
-- - 한국 날짜 기준 : now() AT TIME ZONE 'Asia/Seoul'
INSERT INTO habit_checks (habit_id, check_date, created_at)
SELECT
  h.id,
  (now() AT TIME ZONE 'Asia/Seoul')::date - d,
  now() - make_interval(days => d)
FROM habits h
CROSS JOIN generate_series(0, 27) AS d
WHERE (h.id * 31 + d * 7) % 10 < 6
  AND (now() AT TIME ZONE 'Asia/Seoul')::date - d >= (h.created_at AT TIME ZONE 'Asia/Seoul')::date;

-- 4. 응원 이모지 (스터디마다 0~5종류)
WITH emoji_list AS (
  SELECT ARRAY['👍', '🔥', '🌱', '💪', '🎉', '😍', '👏', '🍀'] AS list
)
INSERT INTO study_emojis (study_id, emoji, count)
SELECT
  s.id,
  emoji_list.list[(s.id + n) % 8 + 1],
  (s.id * 7 + n * 13) % 40 + 1
FROM studies s
CROSS JOIN emoji_list
CROSS JOIN LATERAL generate_series(1, s.id % 6) AS n;

-- 5. 완료한 집중 기록 (스터디마다 0~6번, 스터디를 만든 뒤의 날짜만, 포인트 = 3 + 10분마다 1)
WITH targets AS (SELECT ARRAY[25, 30, 45, 50, 60] AS list)
INSERT INTO focus_sessions (study_id, target_minutes, points, started_at, ended_at, created_at)
SELECT
  s.id,
  targets.list[(s.id + n) % 5 + 1],
  3 + targets.list[(s.id + n) % 5 + 1] / 10,
  now() - make_interval(days => n, mins => targets.list[(s.id + n) % 5 + 1]),
  now() - make_interval(days => n),
  now() - make_interval(days => n, mins => targets.list[(s.id + n) % 5 + 1])
FROM studies s
CROSS JOIN targets
CROSS JOIN LATERAL generate_series(1, LEAST(s.id % 7, 48 - s.id)) AS n;

-- 6. 스터디 포인트 = 완료한 집중 기록 포인트 합계
UPDATE studies s
SET points = f.total
FROM (
  SELECT study_id, SUM(points)::int AS total
  FROM focus_sessions
  GROUP BY study_id
) f
WHERE f.study_id = s.id;
