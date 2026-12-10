import { useState } from "react";
import Input from "./Input";

// 비밀번호 입력칸 (눈 아이콘 버튼으로 보기 · 숨기기)
function PasswordInput(props) {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <Input
      {...props}
      type={isVisible ? "text" : "password"}
      action={
        <button
          type="button"
          className="input-action"
          onClick={handleToggle}
          aria-label={isVisible ? "비밀번호 숨기기" : "비밀번호 보기"}
        >
          <img
            src={isVisible ? "/images/icons/ic-eye-on.svg" : "/images/icons/ic-eye-off.svg"}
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
