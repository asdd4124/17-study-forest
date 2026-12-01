import HttpError from "./HttpError.js";

// 비밀번호 불일치 (401)
class UnauthorizedError extends HttpError {
  constructor(message) {
    super(401, message);
  }
}

export default UnauthorizedError;
