import Button from "./Button";
import IntroReveal from "./IntroReveal";
import "./IntroClosing.css";

// 마지막 권유 : 옅은 초록 상자 + 시작 버튼
function IntroClosing() {
  return (
    <section className="intro-section intro-closing" aria-labelledby="intro-closing-title">
      <div className="intro-inner">
        <IntroReveal className="intro-closing-box">
          <h2 className="intro-title" id="intro-closing-title">
            오늘, 첫 발자국을 <br />
            찍어 볼까요?
          </h2>
          <p className="intro-text">가입 없이, 스터디 정보와 비밀번호만 적으면 바로 시작해요.</p>
          <div className="intro-actions intro-closing-actions">
            <Button to="/studies/new">스터디 만들기</Button>
            <Button to="/studies" variant="secondary" size="md" hasArrow>
              스터디 둘러보기
            </Button>
          </div>
        </IntroReveal>
      </div>
    </section>
  );
}

export default IntroClosing;
