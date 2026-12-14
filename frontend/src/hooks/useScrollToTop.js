import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

// 페이지를 옮기면(링크 · 버튼 · 이동 함수) 새 페이지를 맨 위에서 시작
// - 뒤로 · 앞으로 가기(POP)는 브라우저가 기억한 자리로 돌아가도록 그대로 둠
// - 같은 페이지 안의 이동(지금 페이지의 로고 다시 누르기)은 건너뜀 → 헤더가 부드럽게 올림
// - 화면을 그리기 전에 올려서 이전 페이지의 스크롤 자리가 잠깐 보이지 않게 (useLayoutEffect)
function useScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const prevPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    const isSamePage = prevPathnameRef.current === pathname;
    prevPathnameRef.current = pathname;
    if (isSamePage || navigationType === "POP") return;

    window.scrollTo(0, 0);
  }, [pathname, navigationType]);
}

export default useScrollToTop;
