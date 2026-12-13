import HttpError from "./HttpError.js";

// 너무 많은 시도 (비밀번호를 여러 번 틀림 · 응원을 너무 많이 보냄) (429)
class TooManyRequestsError extends HttpError {
  constructor(message) {
    super(429, message);
  }
}

export default TooManyRequestsError;
