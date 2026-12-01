import HttpError from "./HttpError.js";

// 이미 처리된 요청 (중복 완료 등) (409)
class ConflictError extends HttpError {
  constructor(message) {
    super(409, message);
  }
}

export default ConflictError;
