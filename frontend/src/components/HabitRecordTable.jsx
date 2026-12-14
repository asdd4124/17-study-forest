import { useEffect, useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import LoadErrorText from "./LoadErrorText";
import LoadingText from "./LoadingText";
import { getHabitRecords } from "../api/habits";
import { EMPTY_STICKER, HABIT_STICKERS, WEEK_DAYS } from "../constants/habit";
import { joinClassNames } from "../utils/className";
import "./HabitRecordTable.css";

// 습관 기록표 (이번 주 월~일, 습관마다 한 날은 색 스티커 · 안 한 날은 빈 스티커)
// - 표가 없을 때(불러오는 중 · 에러 · 습관 없음)는 안내 문구를 상자 가운데에
// 가로로 가려진 쪽 (start : 왼쪽 · end : 오른쪽) → 그쪽 가장자리를 흐리게 해서 밀어 볼 수 있다는 단서
// - 가려진 쪽이 그대로면 이전 값 그대로 (스크롤할 때마다 다시 그리지 않게)
function getHiddenEdges(prev, el) {
  const start = el.scrollLeft > 1;
  const end = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
  return prev.start === start && prev.end === end ? prev : { start, end };
}

function HabitRecordTable({ studyId }) {
  const { data: records, isLoading, error, reload } = useFetch(getHabitRecords, studyId);

  const hasHabits = records?.habits.length > 0;
  const scrollRef = useRef(null);
  const [hiddenEdges, setHiddenEdges] = useState({ start: false, end: false });

  // 처음 그릴 때 · 화면 폭이 바뀔 때 다시 재기
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      setHiddenEdges((prev) => getHiddenEdges(prev, el));
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [hasHabits]);
  const isEmpty = records?.habits.length === 0;

  return (
    <section
      className={joinClassNames("habit-record", !hasHabits && "habit-record-no-table")}
      aria-labelledby="habit-record-title"
    >
      <h2 className="habit-record-title" id="habit-record-title">
        습관 기록표
      </h2>

      {isLoading && (
        <p className="habit-record-notice">
          <LoadingText />
        </p>
      )}
      {error && (
        <p className="habit-record-notice">
          <LoadErrorText message="습관 기록표를 불러오지 못했어요." onRetry={reload} />
        </p>
      )}
      {isEmpty && (
        <p className="habit-record-notice">
          아직 습관이 없어요
          <br />
          오늘의 습관에서 습관을 생성해 보세요
        </p>
      )}

      {/* 좁은 화면에서 가로로 스크롤 : 키보드(방향키)로도 움직이게 포커스를 받고, 표 설명으로 이름 붙임 */}
      {hasHabits && (
        <div
          ref={scrollRef}
          className={joinClassNames(
            "habit-record-scroll",
            hiddenEdges.start && "habit-record-scroll-start",
            hiddenEdges.end && "habit-record-scroll-end",
          )}
          onScroll={(e) => {
            const el = e.currentTarget;
            setHiddenEdges((prev) => getHiddenEdges(prev, el));
          }}
          tabIndex={0}
          role="region"
          aria-labelledby="habit-record-caption"
        >
          <table className="habit-record-table">
            <caption className="visually-hidden" id="habit-record-caption">
              이번 주 습관 기록표 (월요일 ~ 일요일)
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">습관</span>
                </th>
                {WEEK_DAYS.map((day) => (
                  <th scope="col" key={day} className="habit-record-day">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.habits.map((habit, index) => {
                const sticker = HABIT_STICKERS[index % HABIT_STICKERS.length];
                return (
                  <tr key={habit.id}>
                    <th scope="row" className="habit-record-name">
                      {habit.name}
                    </th>
                    {records.dates.map((date) => {
                      const isChecked = habit.checkedDates.includes(date);
                      return (
                        <td key={date} className="habit-record-cell">
                          <img
                            className="habit-record-sticker"
                            src={isChecked ? sticker : EMPTY_STICKER}
                            alt={isChecked ? "완료" : "미완료"}
                            width="36"
                            height="36"
                          />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default HabitRecordTable;
