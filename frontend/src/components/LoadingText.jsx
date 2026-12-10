import { useEffect, useState } from "react";
import "./LoadingText.css";

const SLOW_LOADING_DELAY = 5000; // 이보다 오래 걸리면 안내 한 줄 더 (5초)

// "불러오는 중..." 안내 (목록 · 상세 · 습관 공통)
// - 5초가 넘으면 한 줄 더 : 배포 서버가 잠들었다가 깨어나는 첫 방문은 최대 1분 걸릴 수 있음
// - 불러오는 동안만 화면에 있어서, 다시 불러오면 5초를 처음부터 셈
function LoadingText() {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsSlow(true);
    }, SLOW_LOADING_DELAY);

    return () => {
      clearTimeout(timerId);
    };
  }, []);

  return (
    <span className="loading-text">
      불러오는 중...
      {isSlow && (
        <span className="loading-text-hint">처음 불러올 때는 최대 1분 걸릴 수 있어요.</span>
      )}
    </span>
  );
}

export default LoadingText;
