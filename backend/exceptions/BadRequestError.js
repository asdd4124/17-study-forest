import HttpError from "./HttpError.js";

// 잘못된 요청 (규칙에 맞지 않는 값) (400)
class BadRequestError extends HttpError {
  constructor(message) {
    super(400, message);
  }
}

export default BadRequestError;
