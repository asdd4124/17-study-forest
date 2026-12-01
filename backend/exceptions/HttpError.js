// 상태 코드를 가진 에러 (errorHandler가 status 그대로 응답)
// - 종류별 에러(NotFoundError 등)는 이 클래스를 상속해서 status만 정함
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export default HttpError;
