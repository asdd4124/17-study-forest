import { Link } from "react-router";
import { joinClassNames } from "../utils/className";
import "./Button.css";

// 공통 버튼 (to가 있으면 페이지 이동 링크) · 모양은 Button.css 「버튼 하나의 체계」
// - variant : primary(초록 유리 · 주 버튼) · danger(빨간 바탕 · 삭제 확인) · secondary(맑은 유리 · 보조 버튼) · text(회색 글자) · link(초록 글자)
// - size : lg(큰 버튼 58) · md(이동 버튼 48) · 글자 버튼은 크기 없음
// - hasArrow : 글자 오른쪽 꺾쇠 (">", 페이지 이동 버튼)
// - isLoading : 처리 중 (가운데 도는 고리 · 누를 수 없음 · 화면 읽기에 "처리 중")
function Button({
  to,
  variant = "primary",
  size = "lg",
  hasArrow = false,
  isLoading = false,
  type = "button",
  className,
  disabled,
  children,
  ...props
}) {
  const isTextButton = variant === "text" || variant === "link";
  const buttonClassName = joinClassNames(
    "button",
    "hit-area",
    `button-${variant}`,
    !isTextButton && `button-${size}`,
    className,
  );
  const content = (
    <>
      {children}
      {hasArrow && (
        <img
          className="button-arrow"
          src="/images/icons/ic_arrow_right.svg"
          alt=""
          width="24"
          height="24"
        />
      )}
    </>
  );

  return to ? (
    <Link to={to} className={buttonClassName} {...props}>
      {content}
    </Link>
  ) : (
    <button
      type={type}
      className={buttonClassName}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;
