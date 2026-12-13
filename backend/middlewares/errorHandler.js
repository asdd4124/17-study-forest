import { StructError } from "superstruct";
import { Prisma } from "../generated/prisma/client.ts";
import HttpError from "../exceptions/HttpError.js";

// Prisma 에러 중 400으로 응답할 코드 (검사를 통과했지만 DB가 받지 못하는 값)
// - P2000 : 칸 길이 초과, P2020 : 숫자 범위 초과
const PRISMA_BAD_REQUEST_CODES = ["P2000", "P2020"];

// P2039(Prisma가 따로 분류하지 않은 DB 에러) 중 400으로 응답할 PostgreSQL 에러 코드
// - 22021 : 글자에 NUL(\0) 문자 포함, 23514 : CHECK 제약조건 위반
// - P2039에는 권한·시간 초과 같은 서버 문제도 섞여 있으므로 나머지는 500
const POSTGRES_BAD_REQUEST_CODES = ["22021", "23514"];

// Prisma 에러 중 404로 응답할 코드
// - P2025 : 수정·삭제할 대상이 없음 (확인 직후 다른 요청이 먼저 삭제한 경우)
// - P2003 : 참조할 스터디·습관이 없음 (등록 직전에 삭제된 경우)
const PRISMA_NOT_FOUND_CODES = ["P2025", "P2003"];

// Express가 요청을 읽지 못했을 때 응답 메시지 (상태 코드별, 영어 원문 대신)
const REQUEST_ERROR_MESSAGES = {
  400: "요청 형식이 올바르지 않습니다.",
  413: "요청 내용이 너무 큽니다.",
  415: "지원하지 않는 요청 형식입니다.",
};

// 요청 값 때문에 DB가 받지 못한 에러인지 (Prisma 에러 코드 + PostgreSQL 에러 코드로 판단)
function isPrismaBadRequest(error) {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
    return false;
  }
  const postgresCode = error.meta?.driverAdapterError?.cause?.originalCode;
  return (
    PRISMA_BAD_REQUEST_CODES.includes(error.code) ||
    (error.code === "P2039" && POSTGRES_BAD_REQUEST_CODES.includes(postgresCode))
  );
}

// 에러 종류 → 상태 코드 + JSON 응답 (인자 4개여야 에러 처리용으로 인식)
function errorHandler(error, req, res, next) {
  // 400: 형식 검사 실패
  // - 12/9 : 검사 도구의 영어 원문("At path: targetMinutes -- Expected an integer ...")이 화면 알림에 그대로 보였음
  //   → 화면에는 한국어 공통 문구
  // - 12/11 : 원문에는 받은 값이 그대로 들어 있어(비밀번호 포함) 서버 로그에는 위치 · 규칙만 남김
  if (error instanceof StructError) {
    const where = error.path.join(".") || "(전체)";
    console.warn(
      `[400] ${req.method} ${req.originalUrl} : ${where} · ${error.refinement ?? error.type}`,
    );
    return res.status(400).json({ message: "입력한 값을 다시 확인해 주세요." });
  }
  if (isPrismaBadRequest(error)) {
    console.warn(`[400] ${req.method} ${req.originalUrl} : ${error.message}`);
    return res.status(400).json({ message: "처리할 수 없는 값이 있습니다." });
  }

  // 400 · 401 · 403 · 404 · 409 · 429: 서비스 · 입장 표 확인에서 직접 던진 에러
  if (error instanceof HttpError) {
    return res.status(error.status).json({ message: error.message });
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    PRISMA_NOT_FOUND_CODES.includes(error.code)
  ) {
    return res.status(404).json({ message: "요청한 데이터를 찾을 수 없습니다." });
  }

  // 4xx: Express가 요청을 읽지 못함 (express.json·라우터가 정한 상태 코드 그대로)
  // - 깨진 JSON 400, 주소의 잘못된 %(예: /studies/%) 400, 너무 큰 body 413, 지원하지 않는 charset 415
  // - 영어 원문("Unexpected end of JSON input" 등)은 서버 로그로
  // - 12/11 : 깨진 JSON의 원문에는 받은 본문 일부가 들어 있어(비밀번호 포함) 에러 종류만 남김
  if (error.status >= 400 && error.status < 500) {
    const detail = error.type === "entity.parse.failed" ? error.type : error.message;
    console.warn(`[${error.status}] ${req.method} ${req.originalUrl} : ${detail}`);
    const message = REQUEST_ERROR_MESSAGES[error.status] ?? "요청을 처리할 수 없습니다.";
    return res.status(error.status).json({ message });
  }

  // 500: 그 밖의 서버 오류 (원인은 서버 로그로 확인)
  console.error(error);
  return res.status(500).json({ message: "서버 오류가 발생했습니다." });
}

export default errorHandler;
