import Button from "./Button";
import "./HomeIntro.css";

// 목록 위 한 줄 소개 (처음 온 사람에게 무엇을 하는 곳인지 + 만들기 · 소개 보기)
// - PC 화면의 1/4 아래 높이 : 바로 아래 스터디 목록(Figma)이 첫 화면에 그대로 보이게
function HomeIntro() {
  return (
    <section className="home-intro" aria-labelledby="home-intro-title">
      <h2 className="home-intro-title" id="home-intro-title">
        작은 습관이 모여 <span className="home-intro-mark">숲</span>이 됩니다
      </h2>
      <div className="home-intro-actions">
        <Button to="/studies/new" size="md">
          스터디 만들기
        </Button>
        <Button to="/intro" variant="secondary" size="md" hasArrow>
          소개 보기
        </Button>
      </div>
    </section>
  );
}

export default HomeIntro;
