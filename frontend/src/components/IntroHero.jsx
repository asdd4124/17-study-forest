import { useState } from "react";
import Button from "./Button";
import { canAnimate } from "../hooks/useReveal";
import { joinClassNames } from "../utils/className";
import "./IntroHero.css";

// 소개 페이지 첫 화면 : 가운데 글 (머리말 · 제목 · 소개 · 버튼)만, 헤더 아래 첫 화면을 꽉 채움
// - 머리말은 무엇을 하는 서비스인지 기능 말로 (제목은 이름과 맞는 은유)
// - 스터디 화면 모습(습관 기록표)은 첫 화면에 같이 두지 않고 아래 기록표 섹션에서
// - 움직임은 처음 떠오르기만 (보이는 탭으로 열었을 때)
function IntroHero({ isReduced }) {
  // 페이지가 보이는 채로 열렸을 때만 움직이기 (숨은 탭 · 동작 줄이기면 처음부터 다 보이는 마지막 모습)
  const [isLive] = useState(() => !isReduced && canAnimate());

  return (
    <section
      className={joinClassNames("intro-hero", isLive && "intro-hero-live")}
      aria-labelledby="intro-hero-title"
    >
      <div className="intro-inner intro-hero-inner">
        <div className="intro-hero-copy">
          <p className="intro-eyebrow intro-rise">스터디 습관 기록 · 집중 타이머</p>
          <h1
            className="intro-hero-title intro-rise"
            id="intro-hero-title"
            style={{ "--rise-delay": "0.08s" }}
          >
            작은 습관이 모여 <br />
            <span className="intro-hero-mark">숲</span>이 됩니다
          </h1>
          <p className="intro-hero-text intro-rise" style={{ "--rise-delay": "0.16s" }}>
            습관을 체크한 날마다 기록표에 발자국이 찍히고, 집중한 시간은 포인트로 쌓여요. 가입 없이
            비밀번호 하나로 우리 스터디를 시작해 보세요.
          </p>
          <div
            className="intro-actions intro-hero-actions intro-rise"
            style={{ "--rise-delay": "0.24s" }}
          >
            <Button to="/studies/new">스터디 만들기</Button>
            <Button to="/studies" variant="secondary" size="md" hasArrow>
              스터디 둘러보기
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroHero;
