import { INTRO_MARQUEE_HABITS } from "../constants/intro";
import "./IntroMarquee.css";

// 습관 띠 : 습관 이름 칩이 수평으로 천천히 흐름 (같은 목록 두 벌을 이어 붙여 빈틈 없이)
// - 장식이라 화면 읽기에서 빼기 (aria-hidden)
function IntroMarquee() {
  const list = (
    <ul className="intro-marquee-list">
      {INTRO_MARQUEE_HABITS.map(({ name, sticker }) => (
        <li key={name} className="intro-marquee-item">
          <img src={sticker} alt="" width="24" height="24" />
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="intro-marquee" aria-hidden="true">
      <div className="intro-marquee-track">
        {list}
        {list}
      </div>
    </div>
  );
}

export default IntroMarquee;
