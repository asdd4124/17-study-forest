import { joinClassNames } from "../utils/className";
import "./Input.css";

// 라벨 + 입력칸 + 에러 문구 (multiline이면 여러 줄 입력칸)
// - action : 입력칸 오른쪽 안에 넣을 버튼 (비밀번호 보기 등)
function Input({ id, label, error, multiline = false, action, className, ...props }) {
  const errorId = `${id}-error`;
  const fieldProps = {
    id,
    className: "input-field",
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    ...props,
  };

  return (
    <div className={joinClassNames("input", error && "input-invalid", className)}>
      <label className="input-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-box">
        {multiline ? <textarea {...fieldProps} /> : <input {...fieldProps} />}
        {action}
      </div>
      {error && (
        <p className="input-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
