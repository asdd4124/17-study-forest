import IntroReveal from "./IntroReveal";
import IntroStampGrid from "./IntroStampGrid";
import { HABIT_STICKERS } from "../constants/habit";
import { INTRO_RECORD_HABITS } from "../constants/intro";
import useReveal from "../hooks/useReveal";
import "./IntroRecord.css";

// 습관 기록표 소개 : 왼쪽 글 + 오른쪽 실제 크기 기록표 (스크롤해서 화면에 들어오면 발자국이 한 번 찍힘)
// - 기본은 다 찍힌 모습 (숨은 탭 · 동작 줄이기 · 스크롤 없이 찍은 화면) · 찍히는 움직임은 스크롤할 때만
function IntroRecord({ isReduced }) {
  const [ref, phase] = useReveal({ rootMargin: "0px 0px -20% 0px" });

  return (
    <section className="intro-section intro-record" aria-labelledby="intro-record-title">
      <div className="intro-inner intro-record-inner">
        <IntroReveal className="intro-record-copy">
          <p className="intro-eyebrow">습관 기록표</p>
          <h2 className="intro-title" id="intro-record-title">
            일주일의 꾸준함이 <br />한 장에 모여요
          </h2>
          <p className="intro-text">
            월요일부터 일요일까지, 체크한 날마다 습관별 색깔 발자국이 찍혀요. 빈칸이 하나씩 채워지는
            재미로 오늘도 이어 가요.
          </p>
          <ul className="intro-record-stickers" aria-hidden="true">
            {HABIT_STICKERS.map((sticker) => (
              <li key={sticker}>
                <img src={sticker} alt="" width="24" height="24" />
              </li>
            ))}
          </ul>
          <p className="intro-record-caption">발자국 스티커 {HABIT_STICKERS.length}가지 색</p>
        </IntroReveal>

        <div ref={ref} className="intro-record-panel" aria-hidden="true">
          <p className="intro-record-panel-title">습관 기록표</p>
          <IntroStampGrid
            habits={INTRO_RECORD_HABITS}
            isPlaying={phase === "shown"}
            isReduced={isReduced || phase === "static"}
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}

export default IntroRecord;
