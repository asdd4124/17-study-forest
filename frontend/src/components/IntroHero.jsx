import { useState } from "react";
import Button from "./Button";
import EmojiCounts from "./EmojiCounts";
import IntroStampGrid from "./IntroStampGrid";
import PointBadge from "./PointBadge";
import StudyTitle from "./StudyTitle";
import { BACKGROUNDS } from "../constants/backgrounds";
import { DEFAULT_FOCUS_MINUTES, FOCUS_MINUTES_MAX, FOCUS_MINUTES_MIN } from "../constants/focus";
import { HABIT_STICKERS } from "../constants/habit";
import { INTRO_HERO_HABITS, INTRO_HERO_STUDY } from "../constants/intro";
import useInView from "../hooks/useInView";
import { canAnimate } from "../hooks/useReveal";
import { joinClassNames } from "../utils/className";
import { formatTimer } from "../utils/date";
import "./IntroHero.css";

const MINUTE_MS = 60 * 1000;

// 소개 페이지 첫 화면 : 가운데 글 (제목 · 소개 · 버튼 · 숫자 3개) + 아래에 스터디 화면 한 장
// - 스터디 화면은 실제 상세 페이지 부품(응원 이모지 · 제목 · 포인트 · 습관 기록표)과 오늘의 집중 처음 모습
// - 스터디 화면은 보기만 (inert : 누르거나 키보드로 갈 수 없음 · aria-hidden : 화면 읽기에서 빼기)
// - 움직임은 처음 떠오르기와 화면에 보이면 기록표에 발자국이 한 번 찍히는 것만 (보이는 탭으로 열었을 때)
function IntroHero({ isReduced }) {
  const [ref, isInView] = useInView({ once: true });
  // 페이지가 보이는 채로 열렸을 때만 움직이기 (숨은 탭 · 동작 줄이기면 처음부터 다 보이는 마지막 모습)
  const [isLive] = useState(() => !isReduced && canAnimate());

  return (
    <section
      ref={ref}
      className={joinClassNames("intro-hero", isLive && "intro-hero-live")}
      aria-labelledby="intro-hero-title"
    >
      <div className="intro-inner intro-hero-inner">
        <div className="intro-hero-copy">
          <p className="intro-eyebrow intro-rise">함께 쌓는 공부 습관</p>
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
            <Button to="/" variant="secondary" size="md" hasArrow>
              스터디 둘러보기
            </Button>
          </div>
          <ul className="intro-hero-facts intro-rise" style={{ "--rise-delay": "0.32s" }}>
            <li>
              <strong>{BACKGROUNDS.length}가지</strong>
              <span>스터디 배경</span>
            </li>
            <li>
              <strong>{HABIT_STICKERS.length}색</strong>
              <span>발자국 스티커</span>
            </li>
            <li>
              <strong>
                {FOCUS_MINUTES_MIN}~{FOCUS_MINUTES_MAX}분
              </strong>
              <span>집중 타이머</span>
            </li>
          </ul>
        </div>

        <div
          className="intro-window intro-rise"
          style={{ "--rise-delay": "0.4s" }}
          aria-hidden="true"
          inert
        >
          <div className="intro-window-head">
            <div>
              <EmojiCounts emojis={INTRO_HERO_STUDY.emojis} />
              <StudyTitle study={INTRO_HERO_STUDY} as="p" className="intro-window-title" />
            </div>
            <div className="intro-window-points">
              <span>현재까지 획득한 포인트</span>
              <PointBadge points={INTRO_HERO_STUDY.points} />
            </div>
          </div>
          <div className="intro-window-body">
            <div className="intro-window-box intro-window-record">
              <p className="intro-window-box-title">습관 기록표</p>
              <IntroStampGrid
                habits={INTRO_HERO_HABITS}
                isPlaying={isInView}
                isReduced={!isLive}
                size="lg"
              />
            </div>
            {/* 오늘의 집중 : 실제 타이머의 처음 모습 (검정 숫자 + 초록 Start!) */}
            <div className="intro-window-box intro-window-focus">
              <p className="intro-window-box-title">오늘의 집중</p>
              <span className="intro-window-digits">
                {formatTimer(DEFAULT_FOCUS_MINUTES * MINUTE_MS)}
              </span>
              <span className="intro-window-start">
                <img src="/images/icons/ic_play.svg" alt="" width="24" height="24" />
                Start!
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroHero;
