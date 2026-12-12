import useInView from "../hooks/useInView";
import { joinClassNames } from "../utils/className";
import "./IntroReveal.css";

// 화면에 들어오면 아래에서 살짝 떠오르며 나타나기 (한 번만)
// - as : 감쌀 태그 · delay : 나타나기 전에 기다리는 시간 (초, 나란히 있는 것을 차례로)
// - 나머지 속성(aria-hidden · inert 등)은 감싼 태그에
function IntroReveal({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  const [ref, isInView] = useInView({ once: true, rootMargin: "0px 0px -10% 0px" });

  return (
    <Tag
      ref={ref}
      className={joinClassNames("intro-reveal", isInView && "intro-reveal-shown", className)}
      style={{ ...style, "--reveal-delay": `${delay}s` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default IntroReveal;
