import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);

  return () => {
    mediaQuery.removeEventListener("change", onChange);
  };
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// 기기 설정에서 "동작 줄이기"를 켰는지 (켜면 되풀이되는 움직임 없이 마지막 모습만)
function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export default useReducedMotion;
