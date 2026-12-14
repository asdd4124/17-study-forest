import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import NotFoundError from "./exceptions/NotFoundError.js";
import errorHandler from "./middlewares/errorHandler.js";
import focusRouter from "./routes/focusRouter.js";
import habitRouter from "./routes/habitRouter.js";
import studyRouter from "./routes/studyRouter.js";

// 꼭 필요한 환경 변수가 없으면 서버를 켜지 않음 (설정을 빠뜨린 채 실행·배포되는 것을 막기 위해)
const REQUIRED_ENV = ["CORS_ORIGIN", "DATABASE_URL"];
const missingEnv = REQUIRED_ENV.filter((name) => !process.env[name]);
if (missingEnv.length > 0) {
  throw new Error(`환경 변수가 없습니다: ${missingEnv.join(", ")} (.env.example 참고)`);
}

const app = express();
const PORT = process.env.PORT || 3100;

// 응답 헤더에 서버 종류(X-Powered-By: Express)를 알리지 않기
app.disable("x-powered-by");

// 앞단 프록시(Render) 1단을 믿고 req.ip = 실제 접속 주소 (X-Forwarded-For의 맨 오른쪽 값)
// - 맨 오른쪽 값은 Render 프록시가 붙이므로 사용자가 헤더를 꾸며도 바뀌지 않음
// - 비밀번호 확인 · 응원 횟수 제한을 접속 주소별로 세는 데 사용
app.set("trust proxy", 1);

// 프론트엔드 주소에서 오는 요청만 허용 (주소 목록은 .env의 CORS_ORIGIN, 쉼표로 구분)
// - 앞뒤 공백 · 끝의 /는 지우고 비교 (브라우저가 보내는 Origin에는 끝 /가 없음)
const corsOrigins = process.env.CORS_ORIGIN.split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);
app.use(cors({ origin: corsOrigins }));

// 요청 로그 (메서드, 주소, 상태 코드, 응답 시간)
app.use(morgan("dev"));

// 요청 body의 JSON을 req.body 객체로 변환
app.use(express.json());

// 서버 동작 확인 (GET /) : 배포 서버가 잠들었는지 확인하는 용도로도 사용
app.get("/", (req, res) => {
  res.send("공부의 숲 API 서버");
});

// 서버 깨우기 · 상태 확인 (GET /health → { status: "ok" })
// - 무료 서버(Render)는 15분 동안 요청이 없으면 잠들고, 깨어나는 첫 요청은 약 17초 → 발표 15분쯤 전에 사이트를 한 번 열기
//   (프론트엔드가 앱을 열 때 이 주소를 한 번 불러 스스로 깨움 : frontend/src/api/health.js)
// - DB는 부르지 않음 (주기적으로 불러도 DB(Neon) 사용 시간을 쓰지 않도록) · 응답을 저장해 두지 않게 no-store
app.get("/health", (req, res) => {
  res.set("Cache-Control", "no-store").json({ status: "ok" });
});

// 스터디 API (/studies) : 스터디, 습관 목록, 기록표, 이모지, 집중 시작
app.use("/studies", studyRouter);

// 습관 체크 API (/habits)
app.use("/habits", habitRouter);

// 집중 완료 API (/focus-sessions)
app.use("/focus-sessions", focusRouter);

// 없는 주소 → 404
app.use((req, res) => {
  throw new NotFoundError("요청한 주소를 찾을 수 없습니다.");
});

// 에러 응답 처리 (항상 맨 마지막)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`);
});
