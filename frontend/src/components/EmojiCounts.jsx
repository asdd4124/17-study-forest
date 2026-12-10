import { joinClassNames } from "../utils/className";
import "./EmojiCounts.css";

// 응원 이모지와 받은 개수 목록
function EmojiCounts({ emojis, className }) {
  return (
    <ul className={joinClassNames("emoji-counts", className)}>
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
