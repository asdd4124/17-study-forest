import { Link, useLocation } from "react-router";
import useReducedMotion from "../hooks/useReducedMotion";
import Button from "./Button";
import "./Header.css";

// 헤더 오른쪽 글자 링크 : 로고(소개)와 함께 목록 · 소개로 가는 길을 글자로도 (NN/g 'Homepage Links')
// - 소개(/) → 목록 · 목록(/studies) → 소개, 그 밖의 페이지(상세 · 습관 · 집중 · 만들기 · 수정) → 목록
const HEADER_LINKS = {
  "/": { to: "/studies", label: "스터디 둘러보기" },
  "/studies": { to: "/", label: "소개" },
};
const DEFAULT_HEADER_LINK = { to: "/studies", label: "스터디 목록" };

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const headerLink = HEADER_LINKS[pathname] ?? DEFAULT_HEADER_LINK;
  // 소개 · 목록 페이지에 "스터디 만들기" 버튼 (높이 · 모양은 Figma 홈 헤더, 너비는 글자 길이대로)
  const hasCreateButton = isHome || pathname === "/studies";
  const isReduced = useReducedMotion();

  // 소개(/)에서 로고를 다시 누르면 맨 위로 (동작 줄이기 설정이면 바로, 아니면 부드럽게)
  // - 다른 페이지에서 누르면 소개로 옮기고, 새 페이지는 맨 위에서 시작 (useScrollToTop)
  const handleLogoClick = () => {
    if (!isHome) return;
    window.scrollTo({ top: 0, behavior: isReduced ? "auto" : "smooth" });
  };

  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 → 소개 (/), 모바일은 작은 로고 */}
        <Link to="/" className="header-logo hit-area" onClick={handleLogoClick}>
          <picture>
            <source media="(max-width: 743px)" srcSet="/images/logo/img_logo_mobile.svg" />
            <img src="/images/logo/img_logo.svg" alt="공부의 숲" width="182" height="60" />
          </picture>
        </Link>
        <div className="header-actions">
          <Button to={headerLink.to} variant="link" className="header-link">
            {headerLink.label}
          </Button>
          {hasCreateButton && (
            <Button to="/studies/new" className="header-button">
              스터디 만들기
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
