import Button from "./Button";
import "./LoadErrorText.css";

// 불러오지 못했을 때 안내 (목록 · 상세 · 습관 공통) : 느낌표 동그라미 → 문구 → "다시 불러오기" 맑은 유리 버튼
// - 안내 문구 상자(가운데 정렬 flex)에서도 한 덩어리로 보이게 span 하나로 감쌈
// - children : "다시 불러오기" 옆에 둘 다른 길 (상세 → "목록으로")
function LoadErrorText({ message, onRetry, children }) {
  return (
    <span className="load-error-text">
      <span className="load-error-message">{message}</span>
      <span className="load-error-actions">
        <Button variant="secondary" size="md" onClick={onRetry}>
          다시 불러오기
        </Button>
        {children}
      </span>
    </span>
  );
}

export default LoadErrorText;
