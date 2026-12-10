import { Link } from "react-router";
import { joinClassNames } from "../utils/className";
import "./Button.css";

// 공통 버튼 (to가 있으면 페이지 이동 링크)
// - variant : primary(초록) · secondary(회색) · outline(테두리) · text(글자만)
function Button({ to, variant = "primary", type = "button", className, ...props }) {
  const buttonClassName = joinClassNames("button", `button-${variant}`, className);

  return to ? (
    <Link to={to} className={buttonClassName} {...props} />
  ) : (
    <button type={type} className={buttonClassName} {...props} />
  );
}

export default Button;
