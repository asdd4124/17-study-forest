import "dotenv/config";
import { readFile } from "node:fs/promises";
import pg from "pg";

// SQL 파일 실행 (npm run db:init → 01 DDL, 02 DML 순서로 실행)
// - psql이 없는 환경(Render 등)에서도 같은 SQL로 DB를 만들 수 있도록
// - 파일 하나를 통째로 보내서 실행 (중간에 실패하면 에러를 출력하고 멈춤)
// - 01 DDL은 테이블을 모두 지우고 다시 만들기 때문에 로컬 DB에서만 실행
//   (.env가 배포 DB를 가리키는 채로 실행해서 데이터가 사라지지 않도록, 배포 DB는 --allow-remote를 붙였을 때만)
const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];
const ALLOW_REMOTE_OPTION = "--allow-remote";

const args = process.argv.slice(2);
const files = args.filter((arg) => arg !== ALLOW_REMOTE_OPTION);
const host = URL.parse(process.env.DATABASE_URL ?? "")?.hostname;

if (!LOCAL_HOSTS.includes(host) && !args.includes(ALLOW_REMOTE_OPTION)) {
  console.error(`실행 중단: 로컬 DB가 아닙니다 (${host ?? "DATABASE_URL 없음"})`);
  console.error(`배포 DB를 처음 만들 때만 : npm run db:init -- ${ALLOW_REMOTE_OPTION}`);
  process.exit(1);
}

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
