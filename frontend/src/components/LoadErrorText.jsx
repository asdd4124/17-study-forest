import Button from "./Button";
import "./LoadErrorText.css";

// 불러오지 못했을 때 안내 + 옆에 "다시 불러오기" 글자 버튼 (목록 · 상세 · 습관 공통)
// - 안내 문구 상자(가운데 정렬 flex)에서도 한 덩어리로 보이게 span 하나로 감쌈
function LoadErrorText({ message, onRetry }) {
  return (
    <span className="load-error-text">
      {message}
      <Button variant="text" className="load-error-retry" onClick={onRetry}>
        다시 불러오기
      </Button>
    </span>
  );
}

export default LoadErrorText;
