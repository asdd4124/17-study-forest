import { Outlet } from "react-router";
import Header from "./Header";

// 모든 페이지 공통 틀 (헤더 + 페이지 내용)
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default Layout;
