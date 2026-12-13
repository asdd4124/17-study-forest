import { useState } from "react";
import Input from "./Input";
import { joinClassNames } from "../utils/className";

// 비밀번호 입력칸 (눈 아이콘 버튼으로 보기 · 숨기기)
function PasswordInput({ className, ...props }) {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <Input
      {...props}
      className={joinClassNames("input-password", className)}
      type={isVisible ? "text" : "password"}
      action={
        <button
          type="button"
          className="input-action hit-area"
          onClick={handleToggle}
          aria-label={isVisible ? "비밀번호 숨기기" : "비밀번호 보기"}
        >
          <img
            src={
              isVisible
                ? "/images/icons/btn_visibility_on_24px.svg"
                : "/images/icons/btn_visibility_off_24px.svg"
            }
            alt=""
            width="24"
            height="24"
          />
        </button>
      }
    />
  );
}

export default PasswordInput;
