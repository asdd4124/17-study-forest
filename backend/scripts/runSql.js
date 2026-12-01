import "dotenv/config";
import { readFile } from "node:fs/promises";
import pg from "pg";

// SQL 파일 실행 (npm run db:init → 01 DDL, 02 DML 순서로 실행)
// - psql이 없는 환경(Render 등)에서도 같은 SQL로 DB를 만들 수 있도록
// - 파일 하나를 통째로 보내서 실행 (중간에 실패하면 에러를 출력하고 멈춤)
const files = process.argv.slice(2);
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });

try {
  await client.connect();
  for (const file of files) {
    const sql = await readFile(file, "utf8");
    await client.query(sql);
    console.log(`실행 완료: ${file}`);
  }
} catch (error) {
  console.error(`SQL 실행 실패: ${error.message}`);
  process.exitCode = 1;
} finally {
  await client.end();
}
