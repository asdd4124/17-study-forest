import useReveal from "../hooks/useReveal";
import { joinClassNames } from "../utils/className";
import "./IntroReveal.css";

// 스크롤해서 화면에 들어오면 아래에서 살짝 떠오르며 나타나기 (한 번만)
// - 기본은 그대로 보이기 : 숨은 탭 · 동작 줄이기 · 스크롤 없이 찍은 화면에서도 내용이 다 보임 (useReveal)
// - as : 감쌀 태그 · delay : 나타나기 전에 기다리는 시간 (초, 나란히 있는 것을 차례로)
// - 나머지 속성(aria-hidden · inert 등)은 감싼 태그에
function IntroReveal({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  const [ref, phase] = useReveal({ rootMargin: "0px 0px -10% 0px" });

  return (
    <Tag
      ref={ref}
      className={joinClassNames("intro-reveal", `intro-reveal-${phase}`, className)}
      style={{ ...style, "--reveal-delay": `${delay}s` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default IntroReveal;
