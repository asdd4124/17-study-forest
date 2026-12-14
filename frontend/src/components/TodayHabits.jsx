import { useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import useToast from "../hooks/useToast";
import Button from "./Button";
import HabitEditModal from "./HabitEditModal";
import LoadErrorText from "./LoadErrorText";
import LoadingText from "./LoadingText";
import Toast from "./Toast";
import { checkHabit, getTodayHabits, saveHabits, uncheckHabit } from "../api/habits";
import { joinClassNames } from "../utils/className";
import { getErrorMessage } from "../utils/error";
import "./TodayHabits.css";

// 오늘의 습관 목록 (누르면 체크 · 다시 누르면 해제, 체크 여부는 날짜별로 저장)
function TodayHabits({ studyId }) {
  const { data, setData, isLoading, error, reload } = useFetch(getTodayHabits, studyId);
  const { toast, showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false); // 목록 수정 모달 열림
  const pendingIdsRef = useRef(new Set()); // 체크 · 해제를 저장하는 중인 습관 id

  const habits = data?.habits ?? [];
  const isEmpty = data?.habits.length === 0;

  // 습관 하나의 체크 상태만 바꾸기
  const setHabitChecked = (habitId, isChecked) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((habit) => (habit.id === habitId ? { ...habit, isChecked } : habit)),
    }));
  };

  // 화면에 먼저 반영하고 저장 (실패하면 되돌리고 알림)
  // - 그 습관의 저장이 끝나기 전에 다시 누르면 무시 (빠른 두 번 클릭에 같은 요청이 두 번 가지 않게)
  const handleToggle = async (habit) => {
    if (pendingIdsRef.current.has(habit.id)) return;
    pendingIdsRef.current.add(habit.id);

    const nextChecked = !habit.isChecked;
    setHabitChecked(habit.id, nextChecked);
    try {
      await (nextChecked ? checkHabit(studyId, habit.id) : uncheckHabit(studyId, habit.id));
    } catch (err) {
      setHabitChecked(habit.id, !nextChecked);
      showToast("error", getErrorMessage(err, "습관을 체크하지 못했어요."));
    } finally {
      pendingIdsRef.current.delete(habit.id);
    }
  };

  const handleEditOpen = () => {
    setIsEditing(true);
  };

  const handleEditClose = () => {
    setIsEditing(false);
  };

  // 수정 완료 → 저장 후 받은 오늘의 습관으로 바꾸고 모달 닫기
  const handleSave = async (nextHabits) => {
    const result = await saveHabits(studyId, nextHabits);
    setData(result);
    setIsEditing(false);
  };

  return (
    <section className="today-habits" aria-labelledby="today-habits-title">
      <div className="today-habits-header">
        <h2 className="today-habits-title" id="today-habits-title">
          오늘의 습관
        </h2>
        <Button
          variant="link"
          className="today-habits-edit"
          onClick={handleEditOpen}
          disabled={!data}
        >
          목록 수정
        </Button>
      </div>

      {isLoading && (
        <p className="status-text">
          <LoadingText />
        </p>
      )}
      {error && (
        <p className="status-text">
          <LoadErrorText message="오늘의 습관을 불러오지 못했어요." onRetry={reload} />
        </p>
      )}
      {isEmpty && (
        <p className="today-habits-empty status-empty">
          아직 습관이 없어요
          <br />
          목록 수정을 눌러 습관을 생성해 보세요
        </p>
      )}

      {habits.length > 0 && (
        <ul className="today-habits-list">
          {habits.map((habit) => (
            <li key={habit.id}>
              <button
                type="button"
                className={joinClassNames("today-habit", habit.isChecked && "today-habit-checked")}
                onClick={() => handleToggle(habit)}
                aria-pressed={habit.isChecked}
              >
                {/* 한 습관은 색과 함께 체크 표시 (색만으로 구분하지 않게) */}
                {habit.isChecked && (
                  <svg
                    className="today-habit-check"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8.5l3 3 6-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <span>{habit.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {isEditing && (
        <HabitEditModal habits={habits} onSave={handleSave} onClose={handleEditClose} />
      )}

      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} />}
    </section>
  );
}

export default TodayHabits;
