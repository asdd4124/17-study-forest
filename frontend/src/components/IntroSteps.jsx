import IntroReveal from "./IntroReveal";
import { BACKGROUNDS } from "../constants/backgrounds";
import { DEFAULT_FOCUS_MINUTES, FOCUS_MINUTES_MAX, FOCUS_MINUTES_MIN } from "../constants/focus";
import { INTRO_STEP_HABITS } from "../constants/intro";
import { joinClassNames } from "../utils/className";
import { formatTimer } from "../utils/date";
import "./IntroSteps.css";

const MINUTE_MS = 60 * 1000;
const CHECKED_HABIT_COUNT = 2; // 오늘의 습관 그림에서 체크된 습관 수 (위에서부터)

// 세 걸음 : 스터디 만들기 → 오늘의 습관 → 오늘의 집중 (카드마다 실제 화면을 줄인 그림, 움직임 없음)
function IntroSteps() {
  return (
    <section className="intro-section intro-steps" aria-labelledby="intro-steps-title">
      <div className="intro-inner">
        <IntroReveal className="intro-heading">
          <p className="intro-eyebrow">이렇게 시작해요</p>
          <h2 className="intro-title" id="intro-steps-title">
            세 걸음이면 충분해요
          </h2>
        </IntroReveal>

        <ol className="intro-steps-list">
          <IntroReveal as="li" className="intro-step">
            <span className="intro-step-number">01</span>
            <h3 className="intro-step-title">스터디 만들기</h3>
            <p className="intro-step-text">
              닉네임과 스터디 이름, 소개를 적고 배경 {BACKGROUNDS.length}가지 중 하나를 골라요.
              비밀번호를 정하면 우리 스터디가 생겨요.
            </p>
            <div className="intro-step-visual" aria-hidden="true">
              <div className="intro-step-backgrounds">
                {BACKGROUNDS.map((background, index) => (
                  <span
                    key={background.value}
                    className={joinClassNames(
                      "intro-step-background",
                      `background-${background.value}`,
                    )}
                  >
                    {index === 0 && (
                      <img
                        className="intro-step-check"
                        src="/images/icons/ic_bg_selected.svg"
                        alt=""
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </IntroReveal>

          <IntroReveal as="li" className="intro-step" delay={0.1}>
            <span className="intro-step-number">02</span>
            <h3 className="intro-step-title">오늘의 습관</h3>
            <p className="intro-step-text">
              매일 지킬 습관을 만들고, 오늘 지킨 습관은 눌러서 체크해요. 체크한 날은 습관 기록표에
              발자국 스티커로 남아요.
            </p>
            <div className="intro-step-visual" aria-hidden="true">
              <ul className="intro-step-habits">
                {INTRO_STEP_HABITS.map((name, index) => (
                  <li
                    key={name}
                    className={joinClassNames(
                      "intro-step-habit",
                      index < CHECKED_HABIT_COUNT && "intro-step-habit-done",
                    )}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </IntroReveal>

          <IntroReveal as="li" className="intro-step" delay={0.2}>
            <span className="intro-step-number">03</span>
            <h3 className="intro-step-title">오늘의 집중</h3>
            <p className="intro-step-text">
              {FOCUS_MINUTES_MIN}~{FOCUS_MINUTES_MAX}분 중 집중할 시간을 정하고 Start!를 눌러요.
              시간을 채우고 Stop!을 누르면 기본 3포인트에 10분마다 1포인트가 더해져요.
            </p>
            <div className="intro-step-visual" aria-hidden="true">
              <div className="intro-step-focus">
                <span className="intro-step-target">
                  <img src="/images/icons/ic_timer.svg" alt="" width="16" height="16" />
                  {formatTimer(DEFAULT_FOCUS_MINUTES * MINUTE_MS)}
                </span>
                <span className="intro-step-digits">00:00</span>
                <span className="intro-step-toast">🎉 5포인트를 획득했습니다!</span>
              </div>
            </div>
          </IntroReveal>
        </ol>
      </div>
    </section>
  );
}

export default IntroSteps;
