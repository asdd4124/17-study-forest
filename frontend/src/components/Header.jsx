import { Link, useLocation } from "react-router";
import useReducedMotion from "../hooks/useReducedMotion";
import Button from "./Button";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isReduced = useReducedMotion();

  // 목록(/)에서 로고를 다시 누르면 맨 위로 (동작 줄이기 설정이면 바로, 아니면 부드럽게)
  // - 다른 페이지에서 누르면 목록으로 옮기고, 새 페이지는 맨 위에서 시작 (useScrollToTop)
  const handleLogoClick = () => {
    if (!isHome) return;
    window.scrollTo({ top: 0, behavior: isReduced ? "auto" : "smooth" });
  };

  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 → 스터디 목록 (/), 모바일은 작은 로고 */}
        <Link to="/" className="header-logo hit-area" onClick={handleLogoClick}>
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
