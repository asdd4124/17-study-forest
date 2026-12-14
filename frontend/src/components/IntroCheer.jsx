import Button from "./Button";
import IntroReveal from "./IntroReveal";
import StudyCard from "./StudyCard";
import { TOP_EMOJI_COUNT } from "../constants/emoji";
import { INTRO_CHEER_STUDIES } from "../constants/intro";
import "./IntroCheer.css";

// 응원 소개 : 스터디 카드 세 장을 나란히 (카드는 보기만 : inert · aria-hidden, 실제 목록은 "스터디 둘러보기"로)
function IntroCheer() {
  return (
    <section className="intro-section intro-cheer" aria-labelledby="intro-cheer-title">
      <div className="intro-inner">
        <IntroReveal className="intro-heading">
          <p className="intro-eyebrow">응원 이모지</p>
          <h2 className="intro-title" id="intro-cheer-title">
            함께라서 더 오래 가요
          </h2>
          <p className="intro-text">
            마음에 드는 스터디에 이모지로 응원을 남겨요. 가장 많이 받은 이모지 {TOP_EMOJI_COUNT}개는
            스터디 카드에도 보여요.
          </p>
        </IntroReveal>

        <IntroReveal className="intro-cheer-cards" delay={0.1} aria-hidden="true" inert>
          {INTRO_CHEER_STUDIES.map((study) => (
            <StudyCard key={study.id} study={study} />
          ))}
        </IntroReveal>

        <IntroReveal className="intro-cheer-browse" delay={0.15}>
          <p>
            목록에서는 스터디 이름으로 검색하고 최근 순 · 포인트 순으로 정렬해 찾아요. 최근에 본
            스터디는 따로 모아 보여 줘요.
          </p>
          <Button to="/studies" variant="link" hasArrow>
            스터디 둘러보기
          </Button>
        </IntroReveal>
      </div>
    </section>
  );
}

export default IntroCheer;
