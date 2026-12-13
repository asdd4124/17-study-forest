import { Outlet, useLocation } from "react-router";
import ErrorBoundary from "./ErrorBoundary";
import Header from "./Header";

// 모든 페이지 공통 틀 (헤더 + 페이지 내용)
// - 페이지 내용에서 에러가 나면 헤더는 두고 안내 화면 (페이지를 옮기면 다시 그림)
function Layout() {
  const location = useLocation();
  return (
    <>
      <Header />
      <ErrorBoundary resetKey={location.key}>
        <Outlet />
      </ErrorBoundary>
    </>
  );
}

export default Layout;
