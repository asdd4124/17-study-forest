import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation, useNavigationType } from "react-router";
import { readJson, writeJson } from "../utils/storage";

const SCROLL_KEY = "pageScroll"; // sessionStorage { [주소 기록 key]: 떠날 때 스크롤 자리 }
const MAX_ENTRIES = 20; // 오래된 기록은 버림
const RESTORE_LIMIT_MS = 4000; // 이 시간 안에 페이지가 길어지지 않으면 되돌리기를 그만둠

function saveScroll(key, y) {
  const entries = Object.entries(readJson(sessionStorage, SCROLL_KEY) ?? {}).filter(
    ([savedKey]) => savedKey !== key,
  );
  writeJson(
    sessionStorage,
    SCROLL_KEY,
    Object.fromEntries([...entries, [key, y]].slice(-MAX_ENTRIES)),
  );
}

function readScroll(key) {
  return readJson(sessionStorage, SCROLL_KEY)?.[key] ?? 0;
}

// 뒤로 가기로 돌아오면 떠날 때의 스크롤 자리로 (목록 페이지)
// - 브라우저도 자리를 되돌리지만, 그 순간에는 카드를 아직 불러오기 전이라 페이지가 짧아 위쪽에 멈춤 (휴대폰 393 · 360)
// - 떠날 때 자리를 저장 → 뒤로 가기(POP)면 페이지가 그만큼 길어졌을 때 그 자리로
//   (이미 그 자리면 그대로라 PC 동작은 같음 · 4초 안에 · 그 사이 직접 스크롤하면 그만)
function useRestoreScrollOnBack() {
  const { key } = useLocation();
  const navigationType = useNavigationType();
  // 돌아갈 자리는 처음 그릴 때 읽어 둠 (아래 '떠날 때 저장'이 덮어쓰기 전에 · 개발 모드의 두 번 실행에도 같은 값)
  const [target] = useState(() => (navigationType === "POP" ? readScroll(key) : 0));

  // 떠날 때 (화면에서 빠지기 직전, 페이지가 아직 그대로일 때) 자리 저장
  useLayoutEffect(() => {
    return () => {
      saveScroll(key, window.scrollY);
    };
  }, [key]);

  useEffect(() => {
    if (target === 0) return;

    const restore = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll < target) return false; // 아직 짧음 (카드를 불러오는 중)
      if (Math.abs(window.scrollY - target) > 1) window.scrollTo(0, target);
      return true;
    };
    if (restore()) return;

    const observer = new ResizeObserver(() => {
      if (restore()) stop();
    });
    const timerId = setTimeout(stop, RESTORE_LIMIT_MS);
    const userEvents = ["wheel", "touchstart", "keydown"];

    function stop() {
      observer.disconnect();
      clearTimeout(timerId);
      userEvents.forEach((type) => window.removeEventListener(type, stop));
    }

    observer.observe(document.body);
    userEvents.forEach((type) => window.addEventListener(type, stop, { passive: true }));

    return stop;
  }, [target]);
}

export default useRestoreScrollOnBack;
