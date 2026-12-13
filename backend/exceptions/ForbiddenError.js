import HttpError from "./HttpError.js";

// 다른 스터디의 입장 표로 요청 (403)
class ForbiddenError extends HttpError {
  constructor(message) {
    super(403, message);
  }
}

export default ForbiddenError;
