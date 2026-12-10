import { Link, useLocation } from "react-router";
import Button from "./Button";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 → 스터디 목록 (/) */}
        <Link to="/" className="header-logo">
          공부의 숲
        </Link>
        {/* 스터디 목록 페이지에서만 "스터디 만들기" 버튼 (Figma 홈 헤더) */}
        {isHome && <Button to="/studies/new">스터디 만들기</Button>}
      </div>
    </header>
  );
}

export default Header;
