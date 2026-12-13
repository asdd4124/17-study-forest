import { useEffect, useRef, useState } from "react";

// 요소가 화면에 보이는지 (ref를 붙인 요소를 IntersectionObserver로 지켜보기)
// - once : 한 번 보이면 그 뒤로는 계속 보이는 것으로 (나타나는 효과)
// - rootMargin : 화면 경계 조정 ("0px 0px -10% 0px" → 화면 아래 10%보다 위로 들어와야 보이는 것으로)
function useInView({ once = false, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once, rootMargin]);

  return [ref, isInView];
}

export default useInView;
