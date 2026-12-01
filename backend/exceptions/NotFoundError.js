import HttpError from "./HttpError.js";

// 찾는 대상 없음 (404)
class NotFoundError extends HttpError {
  constructor(message) {
    super(404, message);
  }
}

export default NotFoundError;
