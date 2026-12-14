import { Outlet, useLocation } from "react-router";
import useScrollToTop from "../hooks/useScrollToTop";
import ErrorBoundary from "./ErrorBoundary";
import Header from "./Header";

// 모든 페이지 공통 틀 (헤더 + 페이지 내용)
// - 페이지 내용에서 에러가 나면 헤더는 두고 안내 화면 (페이지를 옮기면 다시 그림)
// - 페이지를 옮기면 새 페이지를 맨 위에서 시작 (뒤로 가기는 브라우저가 기억한 자리로)
// - 맨 앞 "본문으로 건너뛰기" : 키보드로 처음 Tab을 누르면 나타나고, 헤더를 건너뛰어 페이지 본문(main#main)으로
function Layout() {
  const location = useLocation();
  useScrollToTop();
  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <ErrorBoundary resetKey={location.key}>
        <Outlet />
      </ErrorBoundary>
    </>
  );
}

export default Layout;
