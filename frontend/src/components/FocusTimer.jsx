import { useEffect, useState } from "react";
import { useBlocker } from "react-router";
import useFocusTimer from "../hooks/useFocusTimer";
import useToast from "../hooks/useToast";
import Button from "./Button";
import ConfirmModal from "./ConfirmModal";
import Toast from "./Toast";
import { completeFocus, startFocus } from "../api/focus";
import {
  DEFAULT_FOCUS_MINUTES,
  FOCUS_ENDING_MS,
  FOCUS_MINUTES_MAX,
  FOCUS_MINUTES_MIN,
  FOCUS_STATUS,
} from "../constants/focus";
import { joinClassNames } from "../utils/className";
import { formatTimer } from "../utils/date";
import { getErrorMessage } from "../utils/error";
import "./FocusTimer.css";

const MINUTE_MS = 60 * 1000;

// 분 → 두 자리 글자 (5 → "05")
const toMinutesText = (minutes) => String(minutes).padStart(2, "0");

// 오늘의 집중 타이머
// - 시간(분) 설정 → Start! → 일시정지 · 처음으로 → 시간이 지나면 Stop!으로 포인트 받기
// - onComplete : 포인트를 받은 뒤 스터디 전체 포인트 전달
function FocusTimer({ studyId, onComplete }) {
  const [targetMinutes, setTargetMinutes] = useState(DEFAULT_FOCUS_MINUTES); // 확정한 집중 시간(분)
  const [minutesDraft, setMinutesDraft] = useState(toMinutesText(DEFAULT_FOCUS_MINUTES)); // 입력 중인 글자
  const [sessionId, setSessionId] = useState(null); // 진행 중인 집중 (완료할 때 사용)
  const [isRequesting, setIsRequesting] = useState(false);
  const { toast, showToast } = useToast();

  const { status, remainingMs, isOver, start, pause, reset } = useFocusTimer(targetMinutes);

  const isIdle = status === FOCUS_STATUS.IDLE;
  const isRunning = status === FOCUS_STATUS.RUNNING;
  const isPaused = status === FOCUS_STATUS.PAUSED;
  // 끝나기 직전(10초 이하)만 빨강 : 작동 내내 빨강이면 오류처럼 보임
  const isEnding = !isIdle && !isOver && remainingMs <= FOCUS_ENDING_MS;
  // 가운데 버튼 (Start! · 시간이 지나면 Stop!) : 진행 중이거나 요청 중이면 누를 수 없음
  // - disabled 대신 aria-disabled : 키보드 포커스가 버튼에 그대로 남도록
  const isMainDisabled = isRequesting || (!isOver && isRunning);

  // 집중을 시작한 뒤(진행 · 일시정지 · 시간 지남) 페이지를 떠나면 이번 집중은 포인트 없이 끝남
  // - 앱 안 이동(칩 · 헤더 · 뒤로 가기) : 「정말 나가시겠습니까?」로 한 번 묻기 (Figma popup two-button)
  // - 탭 닫기 · 새로고침 : 브라우저 기본 경고 (beforeunload)
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !isIdle && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (isIdle) return;

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ""; // 예전 브라우저는 이 값이 있어야 경고를 띄움
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isIdle]);

  // 숫자만 3자리까지
  const handleMinutesChange = (e) => {
    setMinutesDraft(e.target.value.replace(/\D/g, "").slice(0, 3));
  };

  // 입력을 마치면 (Enter · 바깥 클릭) 확정
  // - 1~180분으로 맞춤 ("0" → 01:00, "500" → 180:00), 비워 두면 원래 시간 그대로
  const handleMinutesBlur = () => {
    const minutes =
      minutesDraft === ""
        ? targetMinutes
        : Math.min(Math.max(Number(minutesDraft), FOCUS_MINUTES_MIN), FOCUS_MINUTES_MAX);
    setTargetMinutes(minutes);
    setMinutesDraft(toMinutesText(minutes));
  };

  const handleMinutesKeyDown = (e) => {
    if (e.key === "Enter") e.currentTarget.blur();
  };

  // Start! : 처음이면 서버에 집중 시작 기록, 일시정지 중이면 이어서
  const handleStart = async () => {
    if (isPaused) {
      start();
      return;
    }

    setIsRequesting(true);
    try {
      const session = await startFocus(studyId, targetMinutes);
      setSessionId(session.id);
      start();
    } catch (err) {
      showToast("error", getErrorMessage(err, "집중을 시작하지 못했어요."));
    } finally {
      setIsRequesting(false);
    }
  };

  // 처음 상태로 (진행 중이던 집중은 포인트 없이 끝)
  const resetTimer = () => {
    reset();
    setSessionId(null);
  };

  // Stop! : 목표 시간이 지난 뒤 완료 → 포인트 받기
  const handleStop = async () => {
    setIsRequesting(true);
    try {
      const { points, totalPoints } = await completeFocus(studyId, sessionId);
      resetTimer();
      onComplete(totalPoints);
      showToast("success", `${points}포인트를 획득했습니다!`);
    } catch (err) {
      // 다른 곳에서 새 집중을 시작해 끝났거나(409) 없는 집중(404)이면 다시 눌러도 받을 수 없으므로 처음 상태로
      // (이미 완료한 집중을 다시 보내면 서버가 같은 결과를 200으로 줌)
      if ([404, 409].includes(err.response?.status)) resetTimer();
      showToast("error", getErrorMessage(err, "포인트를 받지 못했어요. 다시 눌러 주세요."));
    } finally {
      setIsRequesting(false);
    }
  };

  const handleMainClick = () => {
    if (isMainDisabled) return;
    if (isOver) handleStop();
    else handleStart();
  };

  const handlePause = () => {
    if (isPaused) return;
    pause();
    showToast("error", "집중이 중단되었습니다.");
  };

  const handleReset = () => {
    resetTimer();
    showToast("error", "집중이 중단되었습니다.");
  };

  return (
    <section className="focus-timer" aria-labelledby="focus-timer-title">
      <h2 className="focus-timer-title" id="focus-timer-title">
        오늘의 집중
      </h2>

      {/* 처음 상태 : 목표 시간 칩 자리에 시간을 바꿀 수 있다는 안내 */}
      {isIdle && (
        <p className="focus-timer-hint" id="focus-timer-hint">
          숫자를 눌러 시간을 바꿀 수 있어요 ({FOCUS_MINUTES_MIN}~{FOCUS_MINUTES_MAX}분)
        </p>
      )}
      {!isIdle && (
        <p className="focus-timer-target">
          <img src="/images/icons/ic_timer.svg" alt="" width="19" height="19" />
          <span className="visually-hidden">설정한 시간</span>
          {formatTimer(targetMinutes * MINUTE_MS)}
        </p>
      )}

      {isIdle ? (
        <div className="focus-timer-time">
          {/* 처음 상태에서만 분을 고칠 수 있음 (진행 · 일시정지 중에는 숫자만 보임) */}
          <input
            className="focus-timer-minutes"
            type="text"
            inputMode="numeric"
            enterKeyHint="done"
            autoComplete="off"
            aria-label="집중 시간(분)"
            aria-describedby="focus-timer-hint"
            value={minutesDraft}
            onChange={handleMinutesChange}
            onFocus={(e) => e.target.select()}
            onBlur={handleMinutesBlur}
            onKeyDown={handleMinutesKeyDown}
            style={{ width: `${Math.max(minutesDraft.length, 1)}ch` }}
          />
          <span aria-hidden="true">:00</span>
        </div>
      ) : (
        <p
          className={joinClassNames(
            "focus-timer-time",
            isOver && "focus-timer-time-over",
            isEnding && "focus-timer-time-ending",
          )}
          role="timer"
        >
          {formatTimer(remainingMs)}
        </p>
      )}

      <div className="focus-timer-buttons">
        {(isRunning || isPaused) && !isOver && (
          <button
            type="button"
            className="focus-timer-icon focus-timer-pause"
            onClick={handlePause}
            aria-disabled={isPaused}
            aria-label="일시정지"
          >
            <img src="/images/icons/ic_pause.svg" alt="" width="44" height="44" />
          </button>
        )}
        <Button
          className="focus-timer-main"
          onClick={handleMainClick}
          aria-disabled={isMainDisabled}
        >
          <img
            src={isOver ? "/images/icons/ic_stop.svg" : "/images/icons/ic_play.svg"}
            alt=""
            width="44"
            height="44"
          />
          <span className="focus-timer-main-label">{isOver ? "Stop!" : "Start!"}</span>
        </Button>
        {(isRunning || isPaused) && !isOver && (
          <button
            type="button"
            className="focus-timer-icon focus-timer-reset"
            onClick={handleReset}
            aria-label="처음부터 다시"
          >
            <img src="/images/icons/ic_restart.svg" alt="" width="44" height="44" />
          </button>
        )}
      </div>

      {blocker.state === "blocked" && (
        <ConfirmModal
          message="정말 나가시겠습니까?"
          description="지금 나가면 이번 집중은 포인트 없이 끝나요."
          onCancel={blocker.reset}
          onConfirm={blocker.proceed}
        />
      )}
      {toast && <Toast key={toast.id} type={toast.type} message={toast.message} />}
    </section>
  );
}

export default FocusTimer;
