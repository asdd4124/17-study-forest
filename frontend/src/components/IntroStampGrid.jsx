import { Fragment, useEffect, useState } from "react";
import { EMPTY_STICKER, WEEK_DAYS } from "../constants/habit";
import { joinClassNames } from "../utils/className";
import "./IntroStampGrid.css";

const START_DELAY = 600; // 처음 찍기 전에 기다리는 시간 (ms)
const STAMP_INTERVAL = 140; // 스티커가 하나씩 찍히는 간격

// 소개 페이지 장식용 습관 기록표
// - 월요일 칸 위에서 아래로, 다음 화요일 … 차례로 발자국 스티커가 한 번 찍히고 그대로 멈춤
// - habits : [{ name, sticker, days }] (days : 월 ~ 일, 한 날은 true)
// - isPlaying : true가 되면 찍기 시작 · isReduced : 동작 줄이기면 다 찍힌 모습만
// - size : md (첫 화면) · lg (기록표 섹션 : 실제 기록표와 같은 크기)
function IntroStampGrid({ habits, isPlaying, isReduced, size = "md" }) {
  const [step, setStep] = useState(0);

  // 찍히는 차례 ("습관 번호-요일 번호" → 몇 번째)
  const stampOrder = new Map();
  WEEK_DAYS.forEach((_, dayIndex) => {
    habits.forEach((habit, habitIndex) => {
      if (habit.days[dayIndex]) stampOrder.set(`${habitIndex}-${dayIndex}`, stampOrder.size);
    });
  });
  const total = stampOrder.size;
  const shownStep = isReduced ? total : step;

  useEffect(() => {
    if (!isPlaying || isReduced || step >= total) return;

    const timerId = setTimeout(
      () => {
        setStep((prev) => prev + 1);
      },
      step === 0 ? START_DELAY : STAMP_INTERVAL,
    );

    return () => {
      clearTimeout(timerId);
    };
  }, [isPlaying, isReduced, step, total]);

  return (
    <div className={joinClassNames("intro-stamp-grid", `intro-stamp-grid-${size}`)}>
      <span />
      {WEEK_DAYS.map((day) => (
        <span key={day} className="intro-stamp-day">
          {day}
        </span>
      ))}
      {habits.map((habit, habitIndex) => (
        <Fragment key={habit.name}>
          <span className="intro-stamp-name">{habit.name}</span>
          {WEEK_DAYS.map((day, dayIndex) => {
            const order = stampOrder.get(`${habitIndex}-${dayIndex}`);
            const isStamped = order !== undefined && order < shownStep;

            return (
              <span key={day} className="intro-stamp-cell">
                <img className="intro-stamp-empty" src={EMPTY_STICKER} alt="" />
                {isStamped && <img className="intro-stamp-sticker" src={habit.sticker} alt="" />}
              </span>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}

export default IntroStampGrid;
