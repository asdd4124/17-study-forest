import { BACKGROUNDS } from "../constants/backgrounds";
import { joinClassNames } from "../utils/className";
import "./BackgroundPicker.css";

// 배경 고르기 (색 4개 + 사진 4개 중 하나, 라디오 버튼이라 방향키로도 선택)
function BackgroundPicker({ value, onChange }) {
  return (
    <fieldset className="background-picker">
      <legend className="background-picker-legend">배경을 선택해주세요</legend>
      <div className="background-picker-options">
        {BACKGROUNDS.map((background) => (
          <label
            key={background.value}
            className={joinClassNames("background-picker-option", `background-${background.value}`)}
          >
            <input
              className="visually-hidden"
              type="radio"
              name="background"
              value={background.value}
              checked={background.value === value}
              onChange={onChange}
            />
            <span className="visually-hidden">{background.label}</span>
            {background.image && (
              <img
                className="background-picker-photo"
                src={background.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
            )}
            {background.value === value && (
              <img
                className="background-picker-check"
                src="/images/icons/ic_bg_selected.svg"
                alt=""
                width="32"
                height="32"
              />
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default BackgroundPicker;
