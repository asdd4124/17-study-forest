import Button from "../components/Button";
import "./NotFoundPage.css";

// 404 페이지 (없는 주소 · 없는 스터디)
function NotFoundPage() {
  return (
    <main className="page not-found">
      <p className="not-found-code">404</p>
      <h1 className="not-found-title">페이지를 찾을 수 없어요</h1>
      <p className="not-found-text">주소가 잘못되었거나 삭제된 스터디예요.</p>
      <Button to="/">스터디 목록으로 가기</Button>
    </main>
  );
}

export default NotFoundPage;
