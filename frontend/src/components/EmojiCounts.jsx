import { joinClassNames } from "../utils/className";
import "./EmojiCounts.css";

// 응원 이모지와 받은 개수 목록
// - size : md (상세 31px 칩) · sm (스터디 카드 26px 칩)
function EmojiCounts({ emojis, size = "md", className }) {
  return (
    <ul className={joinClassNames("emoji-counts", `emoji-counts-${size}`, className)}>
      {emojis.map(({ emoji, count }) => (
        <li key={emoji} className="emoji-count">
          <span className="emoji-count-emoji">{emoji}</span>
          {count}
        </li>
      ))}
    </ul>
  );
}

export default EmojiCounts;
