import "dotenv/config";
import pg from "pg";

// 동시 요청 문제 재현 (트러블슈팅 근거 : docs/05_트러블슈팅.md 1~3번)
// - 같은 요청이 동시에 여러 번 들어올 때 "읽고 → 확인하고 → 쓰기" 방식과 DB가 보장하는 방식을 비교
// - 실행 : npm run demo:race (테스트용 스터디를 만들었다가 마지막에 삭제)
const CONCURRENT = 10;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: CONCURRENT + 2 });
const query = (sql, params) => pool.query(sql, params);
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // 요청 사이 처리 시간 재현
const runTogether = (count, task) => Promise.all(Array.from({ length: count }, task));

const {
  rows: [study],
} = await query(
  "INSERT INTO studies (nickname, name, intro, background, password) VALUES ('demo', 'demo', 'demo', 'green', 'x') RETURNING id",
);
const studyId = study.id;

try {
  // 1. 응원 이모지 + 1
  await query("INSERT INTO study_emojis (study_id, emoji, count) VALUES ($1, '🔥', 0)", [studyId]);
  await runTogether(CONCURRENT, async () => {
    const { rows } = await query("SELECT count FROM study_emojis WHERE study_id = $1", [studyId]);
    await delay(5);
    await query("UPDATE study_emojis SET count = $2 WHERE study_id = $1", [
      studyId,
      rows[0].count + 1,
    ]);
  });
  const naiveEmoji = (await query("SELECT count FROM study_emojis WHERE study_id = $1", [studyId]))
    .rows[0].count;

  await query("UPDATE study_emojis SET count = 0 WHERE study_id = $1", [studyId]);
  await runTogether(CONCURRENT, () =>
    query(
      `INSERT INTO study_emojis (study_id, emoji, count) VALUES ($1, '🔥', 1)
       ON CONFLICT (study_id, emoji) DO UPDATE SET count = study_emojis.count + 1`,
      [studyId],
    ),
  );
  const safeEmoji = (await query("SELECT count FROM study_emojis WHERE study_id = $1", [studyId]))
    .rows[0].count;
  console.log(
    `1. 이모지 동시 ${CONCURRENT}번 : 읽고 쓰기 ${naiveEmoji} / upsert ${safeEmoji} (정답 ${CONCURRENT})`,
  );

  // 2. 습관 체크 (같은 날 같은 습관)
  // - UNIQUE가 없는 비교용 테이블을 잠깐 만들어서 "있는지 확인 → 없으면 INSERT"를 실행
  const habitId = (
    await query("INSERT INTO habits (study_id, name) VALUES ($1, 'demo') RETURNING id", [studyId])
  ).rows[0].id;
  await query("CREATE TABLE demo_checks_without_unique (habit_id INT, check_date DATE)");
  try {
    await runTogether(5, async () => {
      const { rowCount } = await query(
        "SELECT 1 FROM demo_checks_without_unique WHERE habit_id = $1 AND check_date = CURRENT_DATE",
        [habitId],
      );
      await delay(5);
      if (rowCount === 0) {
        await query("INSERT INTO demo_checks_without_unique VALUES ($1, CURRENT_DATE)", [habitId]);
      }
    });
    const naiveChecks = (
      await query("SELECT COUNT(*)::int AS count FROM demo_checks_without_unique")
    ).rows[0].count;

    await runTogether(5, () =>
      query(
        "INSERT INTO habit_checks (habit_id, check_date) VALUES ($1, CURRENT_DATE) ON CONFLICT DO NOTHING",
        [habitId],
      ),
    );
    const safeChecks = (
      await query("SELECT COUNT(*)::int AS count FROM habit_checks WHERE habit_id = $1", [habitId])
    ).rows[0].count;
    console.log(
      `2. 습관 체크 동시 5번 : 코드에서만 확인 ${naiveChecks}줄 / UNIQUE + ON CONFLICT ${safeChecks}줄 (정답 1)`,
    );
  } finally {
    await query("DROP TABLE demo_checks_without_unique");
  }

  // 3. 집중 완료 (25분 → 5P)
  const createSession = async () =>
    (
      await query(
        "INSERT INTO focus_sessions (study_id, target_minutes, started_at) VALUES ($1, 25, now() - interval '30 minutes') RETURNING id",
        [studyId],
      )
    ).rows[0].id;

  const naiveSession = await createSession();
  await runTogether(3, async () => {
    const { rows } = await query("SELECT ended_at FROM focus_sessions WHERE id = $1", [
      naiveSession,
    ]);
    await delay(5);
    if (!rows[0].ended_at) {
      await query("UPDATE focus_sessions SET ended_at = now(), points = 5 WHERE id = $1", [
        naiveSession,
      ]);
      await query("UPDATE studies SET points = points + 5 WHERE id = $1", [studyId]);
    }
  });
  const naivePoints = (await query("SELECT points FROM studies WHERE id = $1", [studyId])).rows[0]
    .points;

  await query("UPDATE studies SET points = 0 WHERE id = $1", [studyId]);
  const safeSession = await createSession();
  await runTogether(3, async () => {
    const { rowCount } = await query(
      "UPDATE focus_sessions SET ended_at = now(), points = 5 WHERE id = $1 AND ended_at IS NULL",
      [safeSession],
    );
    if (rowCount === 1)
      await query("UPDATE studies SET points = points + 5 WHERE id = $1", [studyId]);
  });
  const safePoints = (await query("SELECT points FROM studies WHERE id = $1", [studyId])).rows[0]
    .points;
  console.log(
    `3. 집중 완료 동시 3번 : 확인 후 적립 ${naivePoints}P / 조건부 UPDATE ${safePoints}P (정답 5P)`,
  );
} finally {
  await query("DELETE FROM studies WHERE id = $1", [studyId]); // 테스트 데이터 정리 (CASCADE)
  await pool.end();
}
