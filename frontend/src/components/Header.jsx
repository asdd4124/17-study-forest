import { Link } from "react-router";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 → 스터디 목록 (/) */}
        <Link to="/" className="header-logo">
          공부의 숲
        </Link>
      </div>
    </header>
  );
}

export default Header;
