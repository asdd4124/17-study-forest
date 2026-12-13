import { Link, useLocation } from "react-router";
import Button from "./Button";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 → 스터디 목록 (/), 모바일은 작은 로고 */}
        <Link to="/" className="header-logo hit-area">
          <picture>
            <source media="(max-width: 743px)" srcSet="/images/logo/img_logo_mobile.svg" />
            <img src="/images/logo/img_logo.svg" alt="공부의 숲" width="182" height="60" />
          </picture>
        </Link>
        {/* 스터디 목록 페이지에서만 "스터디 만들기" 버튼 (Figma 홈 헤더) */}
        {isHome && (
          <Button to="/studies/new" className="header-button">
            스터디 만들기
          </Button>
        )}
      </div>
    </header>
  );
}

export default Header;
