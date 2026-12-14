import { Link } from "react-router";
import IntroCheer from "../components/IntroCheer";
import IntroClosing from "../components/IntroClosing";
import IntroHero from "../components/IntroHero";
import IntroMarquee from "../components/IntroMarquee";
import IntroRecord from "../components/IntroRecord";
import IntroSteps from "../components/IntroSteps";
import useReducedMotion from "../hooks/useReducedMotion";
import "./IntroPage.css";

// 소개 페이지 (/intro) : 처음 온 사람에게 무엇을 할 수 있는지 보여 주고 스터디 목록 · 만들기로 안내
// - 보여 주는 화면 부품은 실제 부품에 예시 데이터를 넣은 장식 (기능은 실제 페이지에서)
// - 브라우저 탭 제목은 이 페이지에서만 "공부의 숲 · 소개"
function IntroPage() {
  const isReduced = useReducedMotion();

  return (
    <>
      <title>공부의 숲 · 소개</title>
      <main id="main" className="intro">
        <IntroHero isReduced={isReduced} />
        <IntroMarquee />
        <IntroSteps />
        <IntroRecord isReduced={isReduced} />
        <IntroCheer />
        <IntroClosing />
      </main>
      <footer className="intro-footer">
        {/* 로고 이름은 아래 글(© 2026 공부의 숲)에 있으므로 화면 읽기에서는 빼기 */}
        <img src="/images/logo/img_logo.svg" alt="" width="121" height="40" />
        <p className="intro-footer-lead">작은 습관이 모여 숲이 됩니다</p>
        <nav className="intro-footer-links" aria-label="바로 가기">
          <Link to="/" className="hit-area">
            스터디 둘러보기
          </Link>
          <Link to="/studies/new" className="hit-area">
            스터디 만들기
          </Link>
          <a href="https://github.com/asdd4124/17-study-forest" className="hit-area">
            GitHub
          </a>
        </nav>
        <p>코드잇 풀스택 17기 4팀 개인 프로젝트 · © 2026 공부의 숲</p>
      </footer>
    </>
  );
}

export default IntroPage;
