import { Link } from "react-router";
import { joinClassNames } from "../utils/className";
import "./Button.css";

// 공통 버튼 (to가 있으면 페이지 이동 링크)
// - variant : primary(초록 큰 버튼) · secondary(회색 큰 버튼 : 취소) · outline(흰 테두리 버튼) · text(글자만)
// - hasArrow : 글자 오른쪽 꺾쇠 (">", 페이지 이동 버튼)
function Button({
  to,
  variant = "primary",
  hasArrow = false,
  type = "button",
  className,
  children,
  ...props
}) {
  const buttonClassName = joinClassNames("button", `button-${variant}`, className);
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
    <button type={type} className={buttonClassName} {...props}>
      {content}
    </button>
  );
}

export default Button;
