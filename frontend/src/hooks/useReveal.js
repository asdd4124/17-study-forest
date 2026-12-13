import { useEffect, useRef, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// 지금 움직임을 보여 줄 수 있는지 : 보이는 탭 · 동작 줄이기 꺼짐 · IntersectionObserver 있음
export function canAnimate() {
  return (
    typeof IntersectionObserver !== "undefined" &&
    document.visibilityState === "visible" &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

// 나타나기 단계 : 기본은 다 보이는 마지막 모습이고, 움직임은 그 위에 얹는 덤
// - "static" : 처음 · 움직일 수 없을 때 (숨은 탭 · 동작 줄이기 · 스크롤 없이 찍은 화면) → 그대로 보이기
// - "waiting" : 처음 스크롤할 때 화면 아래에 있던 것만 숨겨 두기 (보이던 것이 사라지는 일 없게)
// - "shown" : 화면에 들어오면 나타나기 (한 번만)
// - rootMargin : 화면 경계 조정 ("0px 0px -10% 0px" → 화면 아래 10%보다 위로 들어와야 나타남)
function useReveal({ rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("static");

  useEffect(() => {
    const element = ref.current;
    if (!element || !canAnimate()) return;

    let observer = null;
    const arm = () => {
      const isBelow = element.getBoundingClientRect().top >= window.innerHeight;
      if (!isBelow || !canAnimate()) return;

      setPhase("waiting");
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          setPhase("shown");
          observer.disconnect();
        },
        { rootMargin },
      );
      observer.observe(element);
    };
    window.addEventListener("scroll", arm, { once: true, passive: true });

    return () => {
      window.removeEventListener("scroll", arm);
      observer?.disconnect();
    };
  }, [rootMargin]);

  return [ref, phase];
}

export default useReveal;
