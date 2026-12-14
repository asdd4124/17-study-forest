import Button from "../components/Button";
import "./NotFoundPage.css";

// 404 페이지 (없는 주소 · 없는 스터디)
// - Figma에 없는 화면이라 만들기 페이지와 같은 흰 섹션(696)에 글꼴 · 색 토큰으로
function NotFoundPage() {
  return (
    <main id="main" className="page page-form">
      <section className="panel not-found" aria-labelledby="not-found-title">
        <p className="not-found-code">404</p>
        <h1 className="not-found-title" id="not-found-title">
          페이지를 찾을 수 없어요
        </h1>
        <p className="not-found-text">주소가 잘못되었거나 삭제된 스터디예요.</p>
        <Button to="/studies" className="not-found-button">
          스터디 목록으로 가기
        </Button>
      </section>
    </main>
  );
}

export default NotFoundPage;
