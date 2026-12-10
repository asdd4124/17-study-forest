import "./Toast.css";

const TOAST_ICONS = {
  error: "🚨",
  success: "🎉",
};

// 화면 아래 알림 (error : 경고 · success : 포인트 획득)
function Toast({ type, message }) {
  return (
    <p className={`toast toast-${type}`} role={type === "error" ? "alert" : "status"}>
      <span aria-hidden="true">{TOAST_ICONS[type]} </span>
      {message}
    </p>
  );
}

export default Toast;
